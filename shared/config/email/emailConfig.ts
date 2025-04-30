import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/emailConfig";

addConfig("backend");

updateConfig("backend", {
  templateFolderPath: "templates",
});

setConfig("backend");
