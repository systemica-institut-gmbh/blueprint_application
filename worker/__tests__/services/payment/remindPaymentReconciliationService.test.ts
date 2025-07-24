import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { processPaymentReminders } from "@blueprint/worker/services/payment/remindPaymentReconciliationService";
import { Invoice } from "@blueprint/shared/models/invoice/invoiceModel";
import { PaymentReminder } from "@blueprint/shared/models/paymentReminder/paymentReminderModel";
import { InvoiceStatusEnum } from "@blueprint/shared/interfaces/invoice/invoiceInterface";
import { PaymentReminderStatusEnum } from "@blueprint/shared/interfaces/paymentReminder/paymentReminderInterface";
import { createTransporter } from "@blueprint/shared/processors/email/createTransporter";
import { renderEmailTemplateProcessor } from "@blueprint/shared/processors/email/renderEmailTemplateProcessor";
import { sendEmailProcessor } from "@blueprint/shared/processors/email/sendEmailProcessor";
import { generatePdfProcessor } from "@blueprint/shared/processors/pdf/generatePdfProcessor";
import { renderPdfTemplateProcessor } from "@blueprint/shared/processors/pdf/renderPdfTemplateProcessor";
import { mergePdfBuffers } from "@blueprint/shared/utils/pdf/mergePdfBuffers";
import { getConfig as getPaymentConfig } from "@blueprint/shared/config/payment/paymentConfig";
import { ProductTypeEnum } from "@blueprint/shared/interfaces/product/productInterface";
import { DiscountTypeEnum } from "@blueprint/shared/interfaces/discount/discountInterface";

// Mock all dependencies
vi.mock("@blueprint/shared/models/invoice/invoiceModel");
vi.mock("@blueprint/shared/models/paymentReminder/paymentReminderModel");
vi.mock("@blueprint/shared/processors/email/createTransporter");
vi.mock("@blueprint/shared/processors/email/renderEmailTemplateProcessor");
vi.mock("@blueprint/shared/processors/email/sendEmailProcessor");
vi.mock("@blueprint/shared/processors/pdf/generatePdfProcessor");
vi.mock("@blueprint/shared/processors/pdf/renderPdfTemplateProcessor");
vi.mock("@blueprint/shared/utils/pdf/mergePdfBuffers");
vi.mock("@blueprint/shared/config/payment/paymentConfig");

describe("processPaymentReminders", () => {
  const mockPaymentConfig = {
    paymentReminder: {
      defaultCost: 40,
      defaultReminderTermDays: 14,
      emailTypes: {
        INVOICE_CREATION: "INVOICE_CREATION",
        PAYMENT_TERM_50: "PAYMENT_TERM_50",
        PAYMENT_TERM_100: "PAYMENT_TERM_100",
        PAYMENT_REMINDER_50: "PAYMENT_REMINDER_50",
        PAYMENT_REMINDER_100: "PAYMENT_REMINDER_100",
      },
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getPaymentConfig).mockReturnValue(mockPaymentConfig);
    vi.mocked(createTransporter).mockReturnValue({} as any);
    vi.mocked(renderEmailTemplateProcessor).mockResolvedValue(
      "<html>Email</html>"
    );
    vi.mocked(sendEmailProcessor).mockResolvedValue({} as any);
    vi.mocked(renderPdfTemplateProcessor).mockResolvedValue("<html>PDF</html>");
    vi.mocked(generatePdfProcessor).mockResolvedValue(Buffer.from("PDF"));
    vi.mocked(mergePdfBuffers).mockResolvedValue(Buffer.from("Merged PDF"));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should process payment reminders successfully", async () => {
    const mockInvoice = {
      _id: "invoice123",
      invoiceId: "INV-001",
      user: {
        _id: "user123",
        email: "aelythronrok@gmail.com",
        firstName: "Shamiul",
      },
      products: [
        {
          name: "Test Product",
          type: ProductTypeEnum.SUBSCRIPTION,
          quantity: 1,
          price: 100,
          discount: {
            value: 0,
            type: DiscountTypeEnum.PERCENTAGE,
          },
          vat: 0,
        },
        {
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
      issuedAt: new Date(),
      dueAt: new Date(),
      status: InvoiceStatusEnum.PENDING,
      total: 370,
      paid: 0,
      emailHistory: [],
      paymentReminders: [],
      save: vi.fn().mockResolvedValue(true),
    };

    const mockFind = vi.fn().mockReturnValue({
      populate: vi.fn().mockReturnValue({
        populate: vi.fn().mockResolvedValue([mockInvoice]),
      }),
    });
    vi.mocked(Invoice.find).mockImplementation(mockFind);

    await expect(processPaymentReminders()).resolves.not.toThrow();
    expect(Invoice.find).toHaveBeenCalled();
  });
});
