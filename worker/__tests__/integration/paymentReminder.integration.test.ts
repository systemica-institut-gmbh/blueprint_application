import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { connectToDatabase } from "@blueprint/shared/config/db/databaseConfig";
import { initRedisClient } from "@blueprint/shared/config/db/redisConfig";
import {
  initBullMQ,
  bullMQ,
} from "@blueprint/shared/config/bullMq/bullMQConfig";
import { workerNames } from "@blueprint/shared/constants/workerNames";
import { Invoice } from "@blueprint/shared/models/invoice/invoiceModel";
import { User } from "@blueprint/shared/models/user/userModel";
import { PaymentReminder } from "@blueprint/shared/models/paymentReminder/paymentReminderModel";
import { InvoiceStatusEnum } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { schedulePaymentReconciliationWorker } from "@blueprint/worker/workers/payment/paymentReconciliationWorker";
import mongoose from "mongoose";
import { baseRoleTypes } from "@blueprint/shared/constants/roles";
import { Role } from "@blueprint/shared/models/role/roleModel";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";
import { DiscountTypeEnum } from "@blueprint/shared/interfaces/discount/discountInterface";

describe("Payment Reminder Integration Tests", () => {
  let testUser: any;
  let redis: any;

  beforeAll(async () => {
    // Connect to test database
    await connectToDatabase();
    redis = await initRedisClient();
    initBullMQ();

    const role = await Role.findOne({ roleType: baseRoleTypes.USER });
    if (!role) {
      throw new Error("Role not found");
    }

    // Create test user
    testUser = await User.create({
      email: "srejon@psyomat.de",
      firstName: "Integration",
      lastName: "Test",
      password: "$2a$10$hashedpassword",
      role: role._id,
      active: 1,
    });
  });

  afterAll(async () => {
    // Cleanup
    await User.findByIdAndDelete(testUser._id);
    await Invoice.deleteMany({ user: testUser._id });
    await PaymentReminder.deleteMany({});
    await mongoose.connection.close();
    await redis.quit();
  });

  beforeEach(async () => {
    // Clean up invoices between tests
    await Invoice.deleteMany({ user: testUser._id });
    await PaymentReminder.deleteMany({});
  });

  it("should process payment reminder job successfully", async () => {
    // Create an overdue invoice
    const now = new Date();
    const invoice = await Invoice.create({
      user: testUser._id,
      issuedAt: new Date(now.getTime() - 45 * 24 * 60 * 60 * 1000), // 45 days ago
      dueAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
      status: InvoiceStatusEnum.OVERDUE,
      total: 100,
      paid: 0,
      products: [
        {
          id: new mongoose.Types.ObjectId(),
          name: "Test Product",
          type: ProductTypeEnum.SUBSCRIPTION,
          quantity: 1,
          price: 100,
          discount: {
            value: 0,
            type: DiscountTypeEnum.PERCENTAGE,
          },
          vat: 0,
          amount: 100,
        },
      ],
      invoiceAddress: {
        name: `${testUser.firstName} ${testUser.lastName}`,
        streetAddress: "Test Street",
        postalCode: "12345",
        location: "Test City",
        country: "Germany",
      },
      emailHistory: [
        { emailType: "INVOICE_CREATION", sentAt: new Date() },
        { emailType: "PAYMENT_TERM_50", sentAt: new Date() },
        { emailType: "PAYMENT_TERM_100", sentAt: new Date() },
      ],
    });

    // Execute the worker
    const { paymentReminder } = workerNames;
    await schedulePaymentReconciliationWorker(
      paymentReminder.jobs.remindPaymentReconciliation,
      { test: true }
    );

    // Verify results
    const updatedInvoice = await Invoice.findById(invoice._id).populate(
      "paymentReminders"
    );
    expect(updatedInvoice).toBeDefined();
    expect(updatedInvoice?.status).toBe(InvoiceStatusEnum.ESCALATED);

    // Check if payment reminders were created
    const reminders = await PaymentReminder.find({ invoice: invoice._id });
    expect(reminders.length).toBeGreaterThan(0);
  });

  it("should handle worker queue job", async () => {
    const { paymentReminder } = workerNames;
    const queue = bullMQ.getQueue(paymentReminder.name);

    expect(queue).toBeDefined();

    // Add a job to the queue
    const job = await queue?.add(
      paymentReminder.jobs.remindPaymentReconciliation,
      { test: true }
    );

    expect(job).toBeDefined();
    expect(job?.name).toBe(paymentReminder.jobs.remindPaymentReconciliation);
  });
});
