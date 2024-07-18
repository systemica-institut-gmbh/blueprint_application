import { Request, Response } from "express";
import {
  CustomTemplateParams,
  DefaultTemplateParams,
  PDFFormat,
} from "@shared/interfaces/pdfInterface";
import { pdfProcessor } from "@blueprint/backend/api/processors/pdfProcessor/pdfProcessor";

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

    // Generate QR code for the footer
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

    // Define the output file path for the generated PDF
    // const fileName = "test.pdf";

    // Specify whether to use the default PDF template
    const useDefaultTemplate = true;

    // Define parameters for generating the PDF
    const pdfParams: DefaultTemplateParams | CustomTemplateParams = {
      useDefaultTemplate,
      pdfFormat: PDFFormat.Portrait, // PDF format (Portrait or Landscape)
      contextFileName: "userInvoice.html", // Filename of the HTML context template
      contextVariables, // Variables for the main content of the PDF
      headerVariables, // Variables for the header section of the PDF
      footerVariables, // Variables for the footer section of the PDF
      documentNameVariables: {
        id: 1, // id of the YYMMDDidx so 1 means idx
        documentTypeAbbreviation: "RE",
        documentType: "Rechnung",
        documentAdditionalString: "",
      },
    };

    // Process PDF generation based on the specified parameters
    const data = await pdfProcessor(pdfParams);

    return res.status(200).json({
      message: "PDF generated successfully",
      data: data,
    });
  } catch (error) {
    console.error("Failed to generate PDF:", error);
    return res.status(500).json({
      message: "PDF generated successfully",
      data: error,
    });
  }
};
