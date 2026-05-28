"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSalt = generateSalt;
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
const crypto_1 = __importDefault(require("crypto"));
function generateSalt() {
    return crypto_1.default.randomBytes(16).toString('hex');
}
function hashPassword(password, salt) {
    return crypto_1.default.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}
function verifyPassword(password, hash, salt) {
    return hash === hashPassword(password, salt);
}
