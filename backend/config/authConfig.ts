import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/authConfig";
import { createToken, verifyToken } from "@blueprint/shared/utils";

addConfig("backend", {
  algorithm: "EdDSA",
  createToken: createToken,
  verifyToken: verifyToken,
});

setConfig("backend");
