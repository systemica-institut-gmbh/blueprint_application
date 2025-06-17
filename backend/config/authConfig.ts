import {
  addConfig,
  setConfig,
  updateConfig,
} from "@blueprint/shared/config/auth/authConfig";
import {
  createToken,
  verifyToken,
} from "@blueprint/shared/utils/security/jwtUtils";

addConfig("backend", {
  algorithm: "EdDSA",
  createToken: createToken,
  verifyToken: verifyToken,
  accessTokenExpiresIn: 15 * 60 * 1000, // 15 minutes
  refreshTokenExpiresIn: 15 * 60 * 1000, // 15 minutes
});

setConfig("backend");
