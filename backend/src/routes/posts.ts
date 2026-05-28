import { Router } from 'express';
import { readJson, writeJson } from '../storage/db';
import { Post, Comment } from '../../../shared/types';
import crypto from 'crypto';

const router = Router();

// In a real app we'd verify JWT middleware here

router.get('/', async (req, res) => {
  const posts = await readJson<Post>('content/posts.json');
  res.json(posts);
});

router.post('/', async (req, res) => {
  const { authorId, type, content } = req.body;

  if (!authorId || !type || !content) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  const posts = await readJson<Post>('content/posts.json');
  const newPost: Post = {
    id: crypto.randomUUID(),
    authorId,
    type,
    content,
    createdAt: new Date().toISOString()
  };

  posts.push(newPost);
  await writeJson('content/posts.json', posts);

  res.status(201).json(newPost);
});

router.get('/:id/comments', async (req, res) => {
  const comments = await readJson<Comment>('content/comments.json');
  const postComments = comments.filter(c => c.postId === req.params.id);
  res.json(postComments);
});

router.post('/:id/comments', async (req, res) => {
  const { authorId, content } = req.body;
  const comments = await readJson<Comment>('content/comments.json');

  const newComment: Comment = {
    id: crypto.randomUUID(),
    postId: req.params.id,
    authorId,
    content,
    createdAt: new Date().toISOString()
  };

  comments.push(newComment);
  await writeJson('content/comments.json', comments);

  res.status(201).json(newComment);
});

export default router;
