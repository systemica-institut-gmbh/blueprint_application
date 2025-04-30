import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/email/emailConfig";

addConfig("backend");

updateConfig("backend", {
  templateFolderPath: "templates",
});

setConfig("backend");
