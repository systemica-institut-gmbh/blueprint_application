import { baseRoleTypes } from "@blueprint/shared/constants/roles";
import { Role } from "@blueprint/shared/models/role/roleModel";
/**
 * Manual test script for payment reminder service
 * Run with: npm run test:payment-reminders
 */
import { connectToDatabase } from "@blueprint/shared/config/db/databaseConfig";
import { initRedisClient } from "@blueprint/shared/config/db/redisConfig";
import { Invoice } from "@blueprint/shared/models/invoice/invoiceModel";
import { User } from "@blueprint/shared/models/user/userModel";
import { PaymentReminder } from "@blueprint/shared/models/paymentReminder/paymentReminderModel";
import { InvoiceStatusEnum } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { processPaymentReminders } from "@blueprint/worker/services/payment/remindPaymentReconciliationService";
import {
  bullMQ,
  initBullMQ,
} from "@blueprint/shared/config/bullMq/bullMQConfig";
import { workerNames } from "@blueprint/shared/constants/workerNames";
import logger from "@blueprint/shared/utils/logging/logger";
import { loadConfig } from "@blueprint/shared/utils/env/loadConfig";
import path from "path";
import { initVault } from "@blueprint/shared/processors/vault/initVaultProcessor";
import { rolesSeeder } from "../../backend/seeders/rolesSeeder";
import { loadModels } from "@blueprint/shared/utils/db/loadModels";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";
import mongoose from "mongoose";
import { DiscountTypeEnum } from "@blueprint/shared/interfaces/discount/discountInterface";

// Load environment variables
loadConfig(__dirname, "..", "..", "shared");

interface TestScenario {
  name: string;
  description: string;
  invoiceData: {
    daysAgo: number;
    paymentTermDays: number;
    status: InvoiceStatusEnum;
    emailHistory?: string[];
  };
}

const testScenarios: TestScenario[] = [
  {
    name: "New Invoice - Should send creation email",
    description: "Invoice created today, no emails sent yet",
    invoiceData: {
      daysAgo: 0,
      paymentTermDays: 30,
      status: InvoiceStatusEnum.PENDING,
      emailHistory: [],
    },
  },
  {
    name: "50% Payment Term - Should send friendly reminder",
    description: "Invoice at 50% of payment term",
    invoiceData: {
      daysAgo: 15,
      paymentTermDays: 30,
      status: InvoiceStatusEnum.PENDING,
      emailHistory: ["INVOICE_CREATION"],
    },
  },
  {
    name: "100% Payment Term - Should change to OVERDUE",
    description: "Invoice at 100% of payment term",
    invoiceData: {
      daysAgo: 30,
      paymentTermDays: 30,
      status: InvoiceStatusEnum.PENDING,
      emailHistory: ["INVOICE_CREATION", "PAYMENT_TERM_50"],
    },
  },
  {
    name: "50% Reminder Term - Should create payment reminder",
    description: "Invoice overdue for 7 days",
    invoiceData: {
      daysAgo: 37,
      paymentTermDays: 30,
      status: InvoiceStatusEnum.OVERDUE,
      emailHistory: ["INVOICE_CREATION", "PAYMENT_TERM_50", "PAYMENT_TERM_100"],
    },
  },
  {
    name: "100% Reminder Term - Should escalate",
    description: "Invoice overdue for 14 days",
    invoiceData: {
      daysAgo: 44,
      paymentTermDays: 30,
      status: InvoiceStatusEnum.OVERDUE,
      emailHistory: [
        "INVOICE_CREATION",
        "PAYMENT_TERM_50",
        "PAYMENT_TERM_100",
        "PAYMENT_REMINDER_50",
      ],
    },
  },
];

async function createTestUser(): Promise<any> {
  console.log("Creating test user");

  // all roles debug
  const roles = await Role.find({});
  console.log(roles);

  const role = await Role.findOne({ roleType: baseRoleTypes.USER });
  if (!role) {
    throw new Error("Role not found");
  }

  const existingUser = await User.findOne({
    email: "srejon@psyomat.de",
  });
  if (existingUser) {
    return existingUser;
  }

  return await User.create({
    email: "srejon@psyomat.de",
    firstName: "Payment",
    lastName: "Test",
    password: "$2a$10$YourHashedPasswordHere", // Pre-hashed password
    role: role._id,
    active: 1,
  });
}

async function createTestInvoice(
  user: any,
  scenario: TestScenario
): Promise<any> {
  const now = new Date();
  const issuedAt = new Date(
    now.getTime() - scenario.invoiceData.daysAgo * 24 * 60 * 60 * 1000
  );
  const dueAt = new Date(
    issuedAt.getTime() +
      scenario.invoiceData.paymentTermDays * 24 * 60 * 60 * 1000
  );

  const invoice = await Invoice.create({
    user: user._id,
    issuedAt,
    dueAt,
    status: scenario.invoiceData.status,
    paid: 0,
    products: [
      {
        id: new mongoose.Types.ObjectId(),
        name: "Test Product",
        type: ProductTypeEnum.ADHOC,
        quantity: 1,
        price: 100,
        discount: {
          value: 0,
          type: DiscountTypeEnum.PERCENTAGE,
        },
        vat: 0,
      },
      {
        id: new mongoose.Types.ObjectId(),
        name: "Test Product 2",
        type: ProductTypeEnum.POSTPAID,
        quantity: 2,
        price: 150,
        discount: {
          value: 10,
          type: DiscountTypeEnum.PERCENTAGE,
        },
        vat: 0,
      },
    ],
    invoiceAddress: {
      name: `${user.firstName} ${user.lastName}`,
      streetAddress: "Test Street 123",
      postalCode: "12345",
      location: "Test City",
      country: "Germany",
    },
    shippingAddress: {
      name: `${user.firstName} ${user.lastName}`,
      streetAddress: "Test Street 123",
      postalCode: "12345",
      location: "Test City",
      country: "Germany",
      email: user.email,
      mobile: "1234567890",
    },
    emailHistory:
      scenario.invoiceData.emailHistory?.map((type) => ({
        emailType: type,
        sentAt: new Date(
          now.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000
        ),
      })) || [],
  });

  return invoice;
}

async function runScenario(scenario: TestScenario): Promise<void> {
  logger.info(`\n${"=".repeat(60)}`);
  logger.info(`Running: ${scenario.name}`);
  logger.info(`${scenario.description}`);
  logger.info(`${"=".repeat(60)}\n`);

  try {
    const user = await createTestUser();
    const invoice = await createTestInvoice(user, scenario);

    logger.info(`Created invoice: ${invoice.invoiceId}`);
    logger.info(`Status: ${invoice.status}`);
    logger.info(
      `Email history: ${invoice.emailHistory.map((e: any) => e.emailType).join(", ") || "None"}`
    );

    // Process reminders
    logger.info("\nProcessing payment reminders...");
    await processPaymentReminders();

    // Check results
    const updated = await Invoice.findById(invoice._id).populate(
      "paymentReminders"
    );

    logger.info("\nResults:");
    logger.info(`Status after: ${updated?.status}`);
    logger.info(
      `Emails after: ${updated?.emailHistory.map((e: any) => e.emailType).join(", ") || "None"}`
    );
    logger.info(`Payment reminders: ${updated?.paymentReminders?.length || 0}`);

    if (updated?.paymentReminders && updated.paymentReminders.length > 0) {
      for (const reminder of updated.paymentReminders) {
        logger.info(
          `  - Reminder ${(reminder as any).reminderId}: Stage ${(reminder as any).reminderStage}`
        );
      }
    }

    // Cleanup
    await Invoice.findByIdAndDelete(invoice._id);
    if (updated?.paymentReminders) {
      await PaymentReminder.deleteMany({ invoice: invoice._id });
    }

    logger.info("\n✅ Scenario completed");
  } catch (error) {
    logger.error(`❌ Scenario failed:`, error);
  }
}

async function testViaWorkerQueue(): Promise<void> {
  logger.info("\n🚀 Testing via Worker Queue");

  const { paymentReminder } = workerNames;

  // Queue a job
  const queue = bullMQ.getQueue(paymentReminder.name);
  if (queue) {
    await queue.add(paymentReminder.jobs.remindPaymentReconciliation, {
      test: true,
    });
  }

  logger.info("Job queued. Check worker logs for execution.");

  // Wait a moment then check job status
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (queue) {
    const jobs = await queue.getJobs(["completed", "failed"], 0, 10);
    logger.info(`Recent jobs: ${jobs.length}`);
    for (const job of jobs) {
      logger.info(
        `  - Job ${job.id}: ${job.finishedOn ? "Completed" : "Failed"}`
      );
    }
  }
}

async function cleanup(): Promise<void> {
  // Clean up test data
  await Invoice.deleteMany({
    "invoiceAddress.streetAddress": "Test Street 123",
  });
  await PaymentReminder.deleteMany({
    note: { $regex: /test/i },
  });
  logger.info("Test data cleaned up");
}

async function main(): Promise<void> {
  try {
    logger.info("🚀 Payment Reminder Test Script");
    logger.info("================================\n");

    // Connect to services
    process.env.NODE_ENV = "test";

    await loadModels();
    await connectToDatabase();
    await rolesSeeder();
    await initRedisClient();
    initBullMQ();

    const args = process.argv.slice(2);

    if (args.includes("--queue")) {
      // Test via worker queue
      await testViaWorkerQueue();
    } else if (args.includes("--scenario")) {
      // Run specific scenario
      const index = parseInt(args[args.indexOf("--scenario") + 1]);
      if (index >= 0 && index < testScenarios.length) {
        await runScenario(testScenarios[index]);
      } else {
        logger.error(
          `Invalid scenario index. Use 0-${testScenarios.length - 1}`
        );
      }
    } else if (args.includes("--help")) {
      logger.info("Usage:");
      logger.info(
        "  npm run test:payment-reminders          - Run all scenarios"
      );
      logger.info(
        "  npm run test:payment-reminders --queue  - Test via worker queue"
      );
      logger.info(
        "  npm run test:payment-reminders --scenario N - Run specific scenario"
      );
      logger.info("\nScenarios:");
      testScenarios.forEach((s, i) => {
        logger.info(`  ${i}: ${s.name}`);
      });
    } else {
      // Run all scenarios
      for (const scenario of testScenarios) {
        await runScenario(scenario);
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }

    await cleanup();
  } catch (error) {
    logger.error("Test failed:", error);
  } finally {
    process.exit(0);
  }
}

main();
