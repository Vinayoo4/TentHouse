import { Router } from 'express';
import { readJson, writeJson } from '../storage/db';
import { generateSalt, hashPassword, verifyPassword } from '../auth/crypto';
import jwt from 'jsonwebtoken';
import { User } from '../../../shared/types';
import crypto from 'crypto';

const router = Router();
const SECRET = process.env.JWT_SECRET || 'SUPER_SECRET_SALTEDHASH'; // Default for MVP

router.post('/register', async (req, res) => {
  try {
    const { username, password, role = 'Member', niche, stage } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const users = await readJson<User>('users/users.json');
    if (users.find(u => u.username === username)) {
      return res.status(400).json({ error: 'Username taken' });
    }

    const salt = generateSalt();
    const passwordHash = hashPassword(password, salt);

    const newUser: User = {
      id: crypto.randomUUID(),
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
    await writeJson('users/users.json', users);

    const token = jwt.sign({ id: newUser.id, role: newUser.role, username: newUser.username }, SECRET, { expiresIn: '7d' });

    // Don't leak salt/hash to frontend
    const { passwordHash: _, salt: __, ...userWithoutAuth } = newUser;
    res.status(201).json({ token, user: userWithoutAuth });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const users = await readJson<User>('users/users.json');
    const user = users.find(u => u.username === username);

    if (!user || !verifyPassword(password, user.passwordHash, user.salt)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role, username: user.username }, SECRET, { expiresIn: '7d' });

    const { passwordHash: _, salt: __, ...userWithoutAuth } = user;
    res.json({ token, user: userWithoutAuth });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
