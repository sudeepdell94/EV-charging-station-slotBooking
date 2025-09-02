import CryptoJS from "crypto-js";

// Ensure you have a strong, consistent secret key
const SECRET_KEY = process.env.SECRET_KEY || "your-secret-key";

// ✅ Encrypt the password securely
export const encryptPassword = (password) => {
  if (!password) throw new Error("Password is required for encryption");
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
};

// ✅ Decrypt and return the password
export const decryptPassword = (encryptedPassword) => {
  if (!encryptedPassword) throw new Error("Encrypted password is required");
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedPassword, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error("Decryption error:", error);
    throw new Error("Password decryption failed");
  }
};


