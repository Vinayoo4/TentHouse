export interface User {
  id: string;
  username: string;
  passwordHash: string;
  salt: string;
  role: 'Admin' | 'Member';
  profile: {
    niche?: string;
    stage?: string;
  };
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  type: 'question' | 'win';
  content: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  category: string;
  createdAt: string;
}

export interface Guide {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  createdAt: string;
}
