"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.readJson = readJson;
exports.writeJson = writeJson;
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const DATA_DIR = path_1.default.resolve(__dirname, '../../../../data');
function ensureDir(dirPath) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield promises_1.default.access(dirPath);
        }
        catch (_a) {
            yield promises_1.default.mkdir(dirPath, { recursive: true });
        }
    });
}
function readJson(filename) {
    return __awaiter(this, void 0, void 0, function* () {
        const filePath = path_1.default.join(DATA_DIR, filename);
        try {
            const data = yield promises_1.default.readFile(filePath, 'utf-8');
            return JSON.parse(data);
        }
        catch (error) {
            if (error.code === 'ENOENT') {
                return [];
            }
            throw error;
        }
    });
}
function writeJson(filename, data) {
    return __awaiter(this, void 0, void 0, function* () {
        const filePath = path_1.default.join(DATA_DIR, filename);
        yield ensureDir(path_1.default.dirname(filePath));
        yield promises_1.default.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    });
}
