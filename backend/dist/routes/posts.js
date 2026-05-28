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
// In a real app we'd verify JWT middleware here
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const posts = yield (0, db_1.readJson)('content/posts.json');
    res.json(posts);
}));
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { authorId, type, content } = req.body;
    if (!authorId || !type || !content) {
        return res.status(400).json({ error: 'Missing fields' });
    }
    const posts = yield (0, db_1.readJson)('content/posts.json');
    const newPost = {
        id: crypto_1.default.randomUUID(),
        authorId,
        type,
        content,
        createdAt: new Date().toISOString()
    };
    posts.push(newPost);
    yield (0, db_1.writeJson)('content/posts.json', posts);
    res.status(201).json(newPost);
}));
router.get('/:id/comments', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const comments = yield (0, db_1.readJson)('content/comments.json');
    const postComments = comments.filter(c => c.postId === req.params.id);
    res.json(postComments);
}));
router.post('/:id/comments', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { authorId, content } = req.body;
    const comments = yield (0, db_1.readJson)('content/comments.json');
    const newComment = {
        id: crypto_1.default.randomUUID(),
        postId: req.params.id,
        authorId,
        content,
        createdAt: new Date().toISOString()
    };
    comments.push(newComment);
    yield (0, db_1.writeJson)('content/comments.json', comments);
    res.status(201).json(newComment);
}));
exports.default = router;
