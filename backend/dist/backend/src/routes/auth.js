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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../storage/db");
const crypto_1 = require("../auth/crypto");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_2 = __importDefault(require("crypto"));
const router = (0, express_1.Router)();
const SECRET = 'SUPER_SECRET_SALTEDHASH'; // Default for MVP
router.post('/register', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { username, password, role = 'Member', niche, stage } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password required' });
        }
        const users = yield (0, db_1.readJson)('users/users.json');
        if (users.find(u => u.username === username)) {
            return res.status(400).json({ error: 'Username taken' });
        }
        const salt = (0, crypto_1.generateSalt)();
        const passwordHash = (0, crypto_1.hashPassword)(password, salt);
        const newUser = {
            id: crypto_2.default.randomUUID(),
            username,
            passwordHash,
            salt,
            role,
            profile: {
                niche,
                stage
            },
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        yield (0, db_1.writeJson)('users/users.json', users);
        const token = jsonwebtoken_1.default.sign({ id: newUser.id, role: newUser.role, username: newUser.username }, SECRET, { expiresIn: '7d' });
        // Don't leak salt/hash to frontend
        const { passwordHash: _, salt: __ } = newUser, userWithoutAuth = __rest(newUser, ["passwordHash", "salt"]);
        res.status(201).json({ token, user: userWithoutAuth });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
}));
router.post('/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password required' });
        }
        const users = yield (0, db_1.readJson)('users/users.json');
        const user = users.find(u => u.username === username);
        if (!user || !(0, crypto_1.verifyPassword)(password, user.passwordHash, user.salt)) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role, username: user.username }, SECRET, { expiresIn: '7d' });
        const { passwordHash: _, salt: __ } = user, userWithoutAuth = __rest(user, ["passwordHash", "salt"]);
        res.json({ token, user: userWithoutAuth });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
}));
exports.default = router;
