import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/pdfConfig";

addConfig("backend");

updateConfig("backend", {
  templateFolderPath: "templates",
  headerVariables: {
    formData: {
      senderCompanyNameOfficial: "blueprint",
      documentType: "DOCUMENTTYPE",
      documentReference: "DOCUMENTREFERENCE",
    },
  },
  footerVariables: {
    formData: {
      senderCompanyNameInofficial: "SENDERCOMPANYNAMEINOFFICIAL",
      senderStreetAddress: "SENDERSTREETADDRESS",
      senderPlace: "SENDERPLACE",
      senderPostCode: "SENDERPOSTCODE",
      senderVATorTaxID: "SENDERVATORTAXID",
    },
  },
});

setConfig("backend");
