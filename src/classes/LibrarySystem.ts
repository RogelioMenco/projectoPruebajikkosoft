/**
 * PUNTO 3: Sistema de gestión de bibliotecas
 * Implementación de clases para libros, bibliotecas y miembros
 */

import { Book, Member, Library } from '../types';

export class BookClass implements Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  isAvailable: boolean;
  borrowedBy?: string;
  borrowedDate?: Date;

  constructor(
    title: string,
    author: string,
    isbn: string,
    publishedYear: number
  ) {
    this.id = this.generateId();
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.publishedYear = publishedYear;
    this.isAvailable = true;
  }

  private generateId(): string {
    return 'book_' + Math.random().toString(36).substr(2, 9);
  }

  borrow(memberId: string): boolean {
    if (this.isAvailable) {
      this.isAvailable = false;
      this.borrowedBy = memberId;
      this.borrowedDate = new Date();
      return true;
    }
    return false;
  }

  return(): boolean {
    if (!this.isAvailable) {
      this.isAvailable = true;
      this.borrowedBy = undefined;
      this.borrowedDate = undefined;
      return true;
    }
    return false;
  }

  getInfo(): string {
    return `${this.title} by ${this.author} (${this.publishedYear}) - ${this.isAvailable ? 'Available' : 'Borrowed'}`;
  }
}

export class MemberClass implements Member {
  id: string;
  name: string;
  email: string;
  joinDate: Date;
  borrowedBooks: string[];

  constructor(name: string, email: string) {
    this.id = this.generateId();
    this.name = name;
    this.email = email;
    this.joinDate = new Date();
    this.borrowedBooks = [];
  }

  private generateId(): string {
    return 'member_' + Math.random().toString(36).substr(2, 9);
  }

  borrowBook(bookId: string): void {
    if (!this.borrowedBooks.includes(bookId)) {
      this.borrowedBooks.push(bookId);
    }
  }

  returnBook(bookId: string): void {
    this.borrowedBooks = this.borrowedBooks.filter(id => id !== bookId);
  }

  getBorrowedBooksCount(): number {
    return this.borrowedBooks.length;
  }

  canBorrowMore(maxBooks: number = 5): boolean {
    return this.borrowedBooks.length < maxBooks;
  }
}

export class LibraryClass implements Library {
  id: string;
  name: string;
  books: BookClass[];
  members: MemberClass[];

  constructor(name: string) {
    this.id = this.generateId();
    this.name = name;
    this.books = [];
    this.members = [];
  }

  private generateId(): string {
    return 'library_' + Math.random().toString(36).substr(2, 9);
  }

  // Gestión de libros
  addBook(book: BookClass): void {
    this.books.push(book);
  }

  removeBook(bookId: string): boolean {
    const index = this.books.findIndex(book => book.id === bookId);
    if (index !== -1) {
      this.books.splice(index, 1);
      return true;
    }
    return false;
  }

  findBook(query: string): BookClass[] {
    return this.books.filter(book => 
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase()) ||
      book.isbn.includes(query)
    );
  }

  getAvailableBooks(): BookClass[] {
    return this.books.filter(book => book.isAvailable);
  }

  // Gestión de miembros
  addMember(member: MemberClass): void {
    this.members.push(member);
  }

  removeMember(memberId: string): boolean {
    const index = this.members.findIndex(member => member.id === memberId);
    if (index !== -1) {
      this.members.splice(index, 1);
      return true;
    }
    return false;
  }

  findMember(query: string): MemberClass[] {
    return this.members.filter(member => 
      member.name.toLowerCase().includes(query.toLowerCase()) ||
      member.email.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Operaciones de préstamo
  borrowBook(bookId: string, memberId: string): { success: boolean; message: string } {
    const book = this.books.find(b => b.id === bookId);
    const member = this.members.find(m => m.id === memberId);

    if (!book) {
      return { success: false, message: 'Libro no encontrado' };
    }

    if (!member) {
      return { success: false, message: 'Miembro no encontrado' };
    }

    if (!book.isAvailable) {
      return { success: false, message: 'El libro no está disponible' };
    }

    if (!member.canBorrowMore()) {
      return { success: false, message: 'El miembro ha alcanzado el límite de libros' };
    }

    book.borrow(memberId);
    member.borrowBook(bookId);

    return { success: true, message: 'Libro prestado exitosamente' };
  }

  returnBook(bookId: string, memberId: string): { success: boolean; message: string } {
    const book = this.books.find(b => b.id === bookId);
    const member = this.members.find(m => m.id === memberId);

    if (!book) {
      return { success: false, message: 'Libro no encontrado' };
    }

    if (!member) {
      return { success: false, message: 'Miembro no encontrado' };
    }

    if (book.borrowedBy !== memberId) {
      return { success: false, message: 'Este libro no fue prestado a este miembro' };
    }

    book.return();
    member.returnBook(bookId);

    return { success: true, message: 'Libro devuelto exitosamente' };
  }

  // Estadísticas
  getStats() {
    return {
      totalBooks: this.books.length,
      availableBooks: this.getAvailableBooks().length,
      borrowedBooks: this.books.length - this.getAvailableBooks().length,
      totalMembers: this.members.length,
      activeMembers: this.members.filter(m => m.borrowedBooks.length > 0).length
    };
  }
}