import { Request, Response } from "express";
import path from "path";
import {
  DefaultTemplateParams,
  PDFFormat,
} from "@shared/interfaces/pdfInterface";
import { pdfProcessor } from "@blueprint/backend/api/processors/pdfProcessor/pdfProcessor";
import { ensureDirectoryExists } from "@blueprint/backend/api/utils/ensureDirectoryExists";

/**
 * Handles the creation and generation of a PDF document based on request data.
 *
 * @param {Request} req - The HTTP request object.
 * @param {Response} res - The HTTP response object.
 * @returns {Promise<Response>} - A Promise that resolves to the HTTP response.
 */
export const createPDF = async (req: Request, res: Response) => {
  try {
    // Define context variables for the PDF content
    const contextVariables = {
      formData: {
        headers: ["DAT", "ID", "ANZ", "UST", "PREIS €", "Betrag €"],
        data: [
          {
            date: "12.06.2024",
            id: 1,
            anzahl: "Anzahl",
            ust: 19,
            price: 20,
            total: 40,
          },
          {
            date: "12.06.2024",
            id: 2,
            anzahl: "Anzahl",
            ust: 19,
            price: 20,
            total: 40,
          },
        ],
      },
    };

    // Define header variables for the PDF content
    const headerVariables = {
      formData: {
        senderCompanyNameOfficial: "VWED Hausverwaltungsgesellschaft mbH",
        recipientTitle: "recipientTitle",
        recipientFirstName: "recipientFirstName",
        recipientLastName: "recipientLastName",
        recipientCompany: "recipientCompany",
        recipientStreetAddress: "recipientStreetAddress",
        recipientPlace: "recipientPlace",
        recipientPostCode: "recipientPostCode",
        documentType: "documentType",
        documentReference: "documentReference",
        headerDetails: [
          { headerVariable: "headerVariable", headerValue: "headerValue" },
          { headerVariable: "headerVariable", headerValue: "headerValue" },
          { headerVariable: "headerVariable", headerValue: "headerValue" },
        ],
      },
    };

    // Generate QR code for the footer (empty string in this example)
    const qrCodeString = "";

    // Define footer variables for the PDF content, including the generated QR code
    const footerVariables = {
      formData: {
        senderCompanyNameInofficial: "senderCompanyNameInofficial",
        senderStreetAddress: "senderStreetAddress",
        senderPlace: "senderPlace",
        senderPostCode: "senderPostCode",
        senderVATorTaxID: "senderVATorTaxID",
        qrCode: qrCodeString,
      },
    };

    const outputFilePath = path.resolve(
      process.cwd(),
      process.env.PDF_FILE_PATH || ""
    );
    await ensureDirectoryExists(outputFilePath);

    // Define parameters for generating the PDF
    const defaultTemplate: DefaultTemplateParams = {
      contextFileName: "userInvoice.html", // Filename of the HTML context template
      contextVariables, // Variables for the main content of the PDF
      headerVariables, // Variables for the header section of the PDF
      footerVariables, // Variables for the footer section of the PDF
      documentNameVariables: {
        id: "1", // Unique identifier for the document
        documentTypeAbbreviation: "RE", // Abbreviation for the document type
        documentType: "Rechnung", // Full name of the document type
        documentAdditionalString: "", // Any additional string for the document name
      },
      outputFilePath: outputFilePath, // Ensure the output directory exists
    };

    const pdfFormat = PDFFormat.Portrait; // Define the format of the PDF (Portrait or Landscape)

    // Process PDF generation based on the specified parameters
    const data = await pdfProcessor({
      action: "create",
      pdfFormat,
      outputType: "file",
      defaultTemplate,
    });

    // Send a success response with the generated PDF data
    return res.status(200).json({
      message: "PDF generated successfully",
      data: data,
    });
  } catch (error) {
    // Log error and send an error response if PDF generation fails
    console.error("Failed to generate PDF:", error);
    return res.status(500).json({
      message: "Failed to generate PDF",
      data: error,
    });
  }
};
