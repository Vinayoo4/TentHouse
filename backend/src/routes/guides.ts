import { Router } from 'express';
import { readJson, writeJson } from '../storage/db';
import { Guide } from '../../../shared/types';
import crypto from 'crypto';
import { verifyToken } from '../middleware/auth';

const router = Router();

router.get('/', async (req, res) => {
  const guides = await readJson<Guide>('content/guides.json');
  res.json(guides);
});

router.post('/', verifyToken, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content required' });
  }

  const guides = await readJson<Guide>('content/guides.json');
  const newGuide: Guide = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: new Date().toISOString()
  };

  guides.push(newGuide);
  await writeJson('content/guides.json', guides);

  res.status(201).json(newGuide);
});

export default router;
