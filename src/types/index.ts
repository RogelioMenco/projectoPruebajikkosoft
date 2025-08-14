// Tipos para el sistema de gestión de bibliotecas
export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  isAvailable: boolean;
  borrowedBy?: string;
  borrowedDate?: Date;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  joinDate: Date;
  borrowedBooks: string[];
}

export interface Library {
  id: string;
  name: string;
  books: Book[];
  members: Member[];
}

// Tipos para el esquema de base de datos de blogs
export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
  tags: string[];
}

export interface Comment {
  id: string;
  content: string;
  authorId: string;
  postId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tag {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
}