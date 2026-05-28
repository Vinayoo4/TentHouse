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
const express_1 = require("express");
const db_1 = require("../storage/db");
const crypto_1 = __importDefault(require("crypto"));
const router = (0, express_1.Router)();
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const guides = yield (0, db_1.readJson)('content/guides.json');
    res.json(guides);
}));
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content required' });
    }
    const guides = yield (0, db_1.readJson)('content/guides.json');
    const newGuide = {
        id: crypto_1.default.randomUUID(),
        title,
        content,
        createdAt: new Date().toISOString()
    };
    guides.push(newGuide);
    yield (0, db_1.writeJson)('content/guides.json', guides);
    res.status(201).json(newGuide);
}));
exports.default = router;
