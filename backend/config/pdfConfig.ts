import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/pdf/pdfConfig";

addConfig("backend");

updateConfig("backend", {
  templateFolderPath: "templates",
  headerVariables: {
    formData: {
      senderCompanyNameOfficial: "Systemica Institut",
      documentType: "Document Type",
      documentReference: "Document Reference",
    },
  },
  footerVariables: {
    formData: {
      senderCompanyNameInofficial: "Systemica Institut",
      senderStreetAddress: "Systemica Institut GmbH",
      senderPlace: "Einsteinstraße 35",
      senderPostCode: "89077 Ulm",
      senderVATorTaxID: "DE328932264",
    },
  },
});

setConfig("backend");
