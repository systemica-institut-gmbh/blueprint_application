import fs from "fs";
import path from "path";
import forge from "node-forge";

// Generate RSA key pair
const { privateKey, publicKey } = forge.pki.rsa.generateKeyPair(2048);

// Convert keys to PEM format
const privateKeyPem = forge.pki.privateKeyToPem(privateKey);
const publicKeyPem = forge.pki.publicKeyToPem(publicKey);

// Save keys to files
fs.writeFileSync(
  path.join(process.cwd(), "..", "private_key.pem"),
  privateKeyPem
);
fs.writeFileSync(
  path.join(process.cwd(), "..", "public_key.pem"),
  publicKeyPem
);
