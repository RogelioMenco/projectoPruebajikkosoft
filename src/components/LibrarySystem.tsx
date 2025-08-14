import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Library, Plus, Search, ArrowRight, ArrowLeft, CheckCircle, XCircle, BarChart3, Calendar, User, Clock, Filter, BookMarked, TrendingUp, Award } from 'lucide-react';
import { BookClass, MemberClass, LibraryClass } from '../classes/LibrarySystem';

const LibrarySystemDemo: React.FC = () => {
  const [library, setLibrary] = useState<LibraryClass>(new LibraryClass('Biblioteca Central Jikkosoft'));
  const [activeTab, setActiveTab] = useState<'dashboard' | 'books' | 'members' | 'operations'>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'borrowed'>('all');
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [showAddBook, setShowAddBook] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);

  // Estados para formularios
  const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', year: 2024 });
  const [newMember, setNewMember] = useState({ name: '', email: '' });
  const [selectedBook, setSelectedBook] = useState<string>('');
  const [selectedMember, setSelectedMember] = useState<string>('');

  // Inicializar con datos de ejemplo
  useEffect(() => {
    const initialLibrary = new LibraryClass('Biblioteca Central Jikkosoft');
    
    // Agregar libros de ejemplo con más variedad
    const books = [
      new BookClass('Código Limpio: Un Manual de Artesanía de Software Ágil', 'Robert C. Martin', '978-0132350884', 2008),
      new BookClass('El Programador Pragmático: Tu Viaje hacia la Maestría', 'David Thomas & Andrew Hunt', '978-0135957059', 2019),
      new BookClass('Patrones de Diseño: Elementos de Software Orientado a Objetos Reutilizables', 'Gang of Four', '978-0201633612', 1994),
      new BookClass('JavaScript: Las partes buenas', 'Douglas Crockford', '978-0596517748', 2008),
      new BookClass('Refactorización: Mejorando el diseño del código existentee', 'Martin Fowler', '978-0134757599', 2018),
      new BookClass('No sabes JS: Alcance y cierres', 'Kyle Simpson', '978-1449335588', 2014),
      new BookClass('Eloquent JavaScript: Una introducción moderna a la programación', 'Marijn Haverbeke', '978-1593279509', 2018),
      new BookClass('El programador limpio: Un código de conducta para programadores profesionales', 'Robert C. Martin', '978-0137081073', 2011)
    ];
    
    books.forEach(book => initialLibrary.addBook(book));
    
    // Agregar miembros de ejemplo
    const members = [
      new MemberClass('Rogelio Menco Benavides', 'rogelio.menco@jikkosoft.com'),
      new MemberClass('Carlos López Martínez', 'carlos.lopez@jikkosoft.com'),
      new MemberClass('María Rodríguez Silva', 'maria.rodriguez@jikkosoft.com'),
      new MemberClass('Juan Pérez González', 'juan.perez@jikkosoft.com'),
      new MemberClass('Laura Fernández Torres', 'laura.fernandez@jikkosoft.com'),
      new MemberClass('Diego Morales Castro', 'diego.morales@jikkosoft.com')
    ];
    
    members.forEach(member => initialLibrary.addMember(member));
    
    // Realizar algunos préstamos de ejemplo
    initialLibrary.borrowBook(books[0].id, members[0].id);
    initialLibrary.borrowBook(books[2].id, members[1].id);
    initialLibrary.borrowBook(books[4].id, members[2].id);
    
    setLibrary(initialLibrary);
  }, []);

  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleAddBook = () => {
    if (!newBook.title || !newBook.author || !newBook.isbn) {
      showNotification('Por favor completa todos los campos del libro', 'error');
      return;
    }
    
    const book = new BookClass(newBook.title, newBook.author, newBook.isbn, newBook.year);
    
    const updatedLibrary = new LibraryClass(library.name);
    updatedLibrary.books = [...library.books, book];
    updatedLibrary.members = [...library.members];
    setLibrary(updatedLibrary);
    
    setNewBook({ title: '', author: '', isbn: '', year: 2024 });
    setShowAddBook(false);
    showNotification(`"${book.title}" agregado exitosamente`, 'success');
  };

  const handleAddMember = () => {
    if (!newMember.name || !newMember.email) {
      showNotification('Por favor completa todos los campos del miembro', 'error');
      return;
    }
    
    const member = new MemberClass(newMember.name, newMember.email);
    
    const updatedLibrary = new LibraryClass(library.name);
    updatedLibrary.books = [...library.books];
    updatedLibrary.members = [...library.members, member];
    setLibrary(updatedLibrary);
    
    setNewMember({ name: '', email: '' });
    setShowAddMember(false);
    showNotification(`${member.name} agregado como miembro`, 'success');
  };

  const handleBorrowBook = () => {
    if (!selectedBook || !selectedMember) {
      showNotification('Selecciona un libro y un miembro', 'error');
      return;
    }
    
    const result = library.borrowBook(selectedBook, selectedMember);
    showNotification(result.message, result.success ? 'success' : 'error');
    
    if (result.success) {
      const updatedLibrary = new LibraryClass(library.name);
      updatedLibrary.books = [...library.books];
      updatedLibrary.members = [...library.members];
      setLibrary(updatedLibrary);
      setSelectedBook('');
      setSelectedMember('');
    }
  };

  const handleReturnBook = () => {
    if (!selectedBook || !selectedMember) {
      showNotification('Selecciona un libro y un miembro', 'error');
      return;
    }
    
    const result = library.returnBook(selectedBook, selectedMember);
    showNotification(result.message, result.success ? 'success' : 'error');
    
    if (result.success) {
      const updatedLibrary = new LibraryClass(library.name);
      updatedLibrary.books = [...library.books];
      updatedLibrary.members = [...library.members];
      setLibrary(updatedLibrary);
      setSelectedBook('');
      setSelectedMember('');
    }
  };

  const filteredBooks = library.books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'available' && book.isAvailable) ||
                         (filterStatus === 'borrowed' && !book.isAvailable);
    return matchesSearch && matchesFilter;
  });

  const filteredMembers = library.members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = library.getStats();
  const utilizationRate = stats.totalBooks > 0 ? Math.round((stats.borrowedBooks / stats.totalBooks) * 100) : 0;
  const memberEngagement = stats.totalMembers > 0 ? Math.round((stats.activeMembers / stats.totalMembers) * 100) : 0;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5" />;
      case 'error': return <XCircle className="w-5 h-5" />;
      case 'info': return <BarChart3 className="w-5 h-5" />;
      default: return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-500';
      case 'error': return 'bg-red-500';
      case 'info': return 'bg-blue-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header mejorado */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl shadow-lg">
            <Library className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Sistema de Gestión de Bibliotecas</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Plataforma completa para la administración de libros, miembros y operaciones de préstamo.
          Implementado con programación orientada a objetos y TypeScript.
        </p>
      </div>

      {/* Notificación mejorada */}
      {notification && (
        <div className={`fixed top-6 right-6 z-50 ${getNotificationColor(notification.type)} text-white p-4 rounded-xl shadow-2xl transform transition-all duration-300 max-w-md`}>
          <div className="flex items-center">
            {getNotificationIcon(notification.type)}
            <span className="ml-3 font-medium">{notification.message}</span>
          </div>
        </div>
      )}

      {/* Dashboard principal */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Métricas principales mejoradas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-500 rounded-xl">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-blue-700">{stats.totalBooks}</span>
              </div>
              <h3 className="text-blue-800 font-semibold mb-1">Total de Libros</h3>
              <p className="text-blue-600 text-sm">Colección completa</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-500 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-green-700">{stats.availableBooks}</span>
              </div>
              <h3 className="text-green-800 font-semibold mb-1">Disponibles</h3>
              <p className="text-green-600 text-sm">Listos para préstamo</p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl border border-orange-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-500 rounded-xl">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-orange-700">{stats.borrowedBooks}</span>
              </div>
              <h3 className="text-orange-800 font-semibold mb-1">En Préstamo</h3>
              <p className="text-orange-600 text-sm">Actualmente prestados</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-500 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-purple-700">{stats.totalMembers}</span>
              </div>
              <h3 className="text-purple-800 font-semibold mb-1">Miembros</h3>
              <p className="text-purple-600 text-sm">{stats.activeMembers} activos</p>
            </div>
          </div>

          {/* Métricas avanzadas */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-2 text-indigo-600" />
                Tasa de Utilización
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Libros en uso</span>
                    <span className="font-semibold text-indigo-600">{utilizationRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${utilizationRate}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Engagement de miembros</span>
                    <span className="font-semibold text-purple-600">{memberEngagement}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-500" 
                      style={{ width: `${memberEngagement}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Award className="w-6 h-6 mr-2 text-yellow-600" />
                Actividad Reciente
              </h3>
              <div className="space-y-3">
                {library.books.filter(book => !book.isAvailable).slice(0, 3).map(book => {
                  const borrower = library.members.find(m => m.id === book.borrowedBy);
                  return (
                    <div key={book.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="p-2 bg-orange-100 rounded-lg mr-3">
                        <BookMarked className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 text-sm">{book.title}</p>
                        <p className="text-gray-500 text-xs">Prestado a {borrower?.name}</p>
                      </div>
                      <span className="text-xs text-gray-400">
                        {book.borrowedDate?.toLocaleDateString()}
                      </span>
                    </div>
                  );
                })}
                {library.books.filter(book => !book.isAvailable).length === 0 && (
                  <p className="text-gray-500 text-center py-4">No hay actividad reciente</p>
                )}
              </div>
            </div>
          </div>

          {/* Acciones rápidas */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">Acciones Rápidas</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={() => setActiveTab('books')}
                className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-all duration-200 text-left"
              >
                <BookOpen className="w-8 h-8 mb-3" />
                <h4 className="font-semibold mb-1">Gestionar Libros</h4>
                <p className="text-purple-100 text-sm">Agregar, buscar y organizar</p>
              </button>
              <button
                onClick={() => setActiveTab('members')}
                className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-all duration-200 text-left"
              >
                <Users className="w-8 h-8 mb-3" />
                <h4 className="font-semibold mb-1">Gestionar Miembros</h4>
                <p className="text-purple-100 text-sm">Registrar nuevos usuarios</p>
              </button>
              <button
                onClick={() => setActiveTab('operations')}
                className="bg-white/20 backdrop-blur-sm p-4 rounded-xl hover:bg-white/30 transition-all duration-200 text-left"
              >
                <ArrowRight className="w-8 h-8 mb-3" />
                <h4 className="font-semibold mb-1">Préstamos</h4>
                <p className="text-purple-100 text-sm">Prestar y devolver libros</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navegación por pestañas mejorada */}
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'books', label: 'Libros', icon: BookOpen },
              { id: 'members', label: 'Miembros', icon: Users },
              { id: 'operations', label: 'Operaciones', icon: ArrowRight }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-8 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600 bg-purple-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-8">
          {/* Pestaña de Libros mejorada */}
          {activeTab === 'books' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                <div className="flex flex-col sm:flex-row gap-4 flex-1">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Buscar por título, autor o ISBN..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <div className="relative">
                    <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as any)}
                      className="pl-12 pr-8 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
                    >
                      <option value="all">Todos los libros</option>
                      <option value="available">Disponibles</option>
                      <option value="borrowed">Prestados</option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddBook(true)}
                  className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-sm"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Agregar Libro
                </button>
              </div>

              {/* Modal para agregar libro */}
              {showAddBook && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Agregar Nuevo Libro</h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Título del libro"
                        value={newBook.title}
                        onChange={(e) => setNewBook(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="Autor"
                        value={newBook.author}
                        onChange={(e) => setNewBook(prev => ({ ...prev, author: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        placeholder="ISBN"
                        value={newBook.isbn}
                        onChange={(e) => setNewBook(prev => ({ ...prev, isbn: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        placeholder="Año de publicación"
                        value={newBook.year}
                        onChange={(e) => setNewBook(prev => ({ ...prev, year: parseInt(e.target.value) || 2024 }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex gap-4 mt-8">
                      <button
                        onClick={() => setShowAddBook(false)}
                        className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleAddBook}
                        className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Lista de libros mejorada */}
              <div className="grid gap-4">
                {filteredBooks.map(book => (
                  <div key={book.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-purple-300 hover:shadow-md transition-all duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-purple-100 rounded-xl">
                            <BookOpen className="w-6 h-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-800 mb-2">{book.title}</h4>
                            <div className="space-y-1 text-sm text-gray-600">
                              <p className="flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                {book.author}
                              </p>
                              <p className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                {book.publishedYear}
                              </p>
                              <p className="flex items-center">
                                <BarChart3 className="w-4 h-4 mr-2" />
                                ISBN: {book.isbn}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3">
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          book.isAvailable 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-red-100 text-red-800 border border-red-200'
                        }`}>
                          {book.isAvailable ? '✓ Disponible' : '⏱ Prestado'}
                        </span>
                        {!book.isAvailable && book.borrowedBy && (
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Prestado a:</p>
                            <p className="font-medium text-gray-800">
                              {library.members.find(m => m.id === book.borrowedBy)?.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {book.borrowedDate?.toLocaleDateString()}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredBooks.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No se encontraron libros</h3>
                  <p className="text-gray-500">Intenta con otros términos de búsqueda o filtros</p>
                </div>
              )}
            </div>
          )}

          {/* Pestaña de Miembros mejorada */}
          {activeTab === 'members' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar miembros por nombre o email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowAddMember(true)}
                  className="flex items-center px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-sm"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Agregar Miembro
                </button>
              </div>

              {/* Modal para agregar miembro */}
              {showAddMember && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-2xl p-8 max-w-md w-full">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Agregar Nuevo Miembro</h3>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Nombre completo"
                        value={newMember.name}
                        onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={newMember.email}
                        onChange={(e) => setNewMember(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <div className="flex gap-4 mt-8">
                      <button
                        onClick={() => setShowAddMember(false)}
                        className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleAddMember}
                        className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Lista de miembros mejorada */}
              <div className="grid gap-4">
                {filteredMembers.map(member => (
                  <div key={member.id} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-purple-300 hover:shadow-md transition-all duration-200">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-purple-100 rounded-xl">
                          <User className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-gray-800 mb-2">{member.name}</h4>
                          <div className="space-y-1 text-sm text-gray-600">
                            <p className="flex items-center">
                              <span className="w-4 h-4 mr-2">📧</span>
                              {member.email}
                            </p>
                            <p className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              Miembro desde: {member.joinDate.toLocaleDateString()}
                            </p>
                            <p className="flex items-center">
                              <BookOpen className="w-4 h-4 mr-2" />
                              Libros prestados: {member.getBorrowedBooksCount()}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          member.canBorrowMore() 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                        }`}>
                          {member.canBorrowMore() ? '✓ Puede prestar' : '⚠ Límite alcanzado'}
                        </span>
                        {member.getBorrowedBooksCount() > 0 && (
                          <span className="text-sm text-purple-600 font-medium">
                            {member.getBorrowedBooksCount()}/5 libros
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredMembers.length === 0 && (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No se encontraron miembros</h3>
                  <p className="text-gray-500">Intenta con otros términos de búsqueda</p>
                </div>
              )}
            </div>
          )}

          {/* Pestaña de Operaciones mejorada */}
          {activeTab === 'operations' && (
            <div className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Préstamo de libros */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl border border-green-200">
                  <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
                    <div className="p-2 bg-green-500 rounded-xl mr-3">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>
                    Prestar Libro
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-green-800 mb-2">
                        Seleccionar libro disponible
                      </label>
                      <select
                        value={selectedBook}
                        onChange={(e) => setSelectedBook(e.target.value)}
                        className="w-full px-4 py-3 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                      >
                        <option value="">Elige un libro...</option>
                        {library.getAvailableBooks().map(book => (
                          <option key={book.id} value={book.id}>
                            {book.title} - {book.author}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-green-800 mb-2">
                        Seleccionar miembro
                      </label>
                      <select
                        value={selectedMember}
                        onChange={(e) => setSelectedMember(e.target.value)}
                        className="w-full px-4 py-3 border border-green-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                      >
                        <option value="">Elige un miembro...</option>
                        {library.members.filter(m => m.canBorrowMore()).map(member => (
                          <option key={member.id} value={member.id}>
                            {member.name} ({member.getBorrowedBooksCount()}/5 libros)
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <button
                      onClick={handleBorrowBook}
                      disabled={!selectedBook || !selectedMember}
                      className="w-full px-6 py-4 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-lg"
                    >
                      Confirmar Préstamo
                    </button>
                  </div>
                </div>

                {/* Devolución de libros */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200">
                  <h3 className="text-2xl font-bold text-blue-800 mb-6 flex items-center">
                    <div className="p-2 bg-blue-500 rounded-xl mr-3">
                      <ArrowLeft className="w-6 h-6 text-white" />
                    </div>
                    Devolver Libro
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-blue-800 mb-2">
                        Seleccionar libro prestado
                      </label>
                      <select
                        value={selectedBook}
                        onChange={(e) => setSelectedBook(e.target.value)}
                        className="w-full px-4 py-3 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                      >
                        <option value="">Elige un libro...</option>
                        {library.books.filter(book => !book.isAvailable).map(book => (
                          <option key={book.id} value={book.id}>
                            {book.title} - {book.author}
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-blue-800 mb-2">
                        Confirmar miembro
                      </label>
                      <select
                        value={selectedMember}
                        onChange={(e) => setSelectedMember(e.target.value)}
                        className="w-full px-4 py-3 border border-blue-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                      >
                        <option value="">Elige un miembro...</option>
                        {library.members.filter(m => m.borrowedBooks.length > 0).map(member => (
                          <option key={member.id} value={member.id}>
                            {member.name} ({member.getBorrowedBooksCount()} libros prestados)
                          </option>
                        ))}
                      </select>
                    </div>
                    
                    <button
                      onClick={handleReturnBook}
                      disabled={!selectedBook || !selectedMember}
                      className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-lg"
                    >
                      Confirmar Devolución
                    </button>
                  </div>
                </div>
              </div>

              {/* Libros actualmente prestados */}
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-orange-600" />
                  Préstamos Activos
                </h3>
                <div className="space-y-4">
                  {library.books.filter(book => !book.isAvailable).map(book => {
                    const borrower = library.members.find(m => m.id === book.borrowedBy);
                    const daysBorrowed = book.borrowedDate ? 
                      Math.floor((new Date().getTime() - book.borrowedDate.getTime()) / (1000 * 3600 * 24)) : 0;
                    
                    return (
                      <div key={book.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-orange-100 rounded-xl">
                            <BookMarked className="w-6 h-6 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800">{book.title}</h4>
                            <p className="text-gray-600">por {book.author}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-800">{borrower?.name}</p>
                          <p className="text-sm text-gray-500">
                            Prestado hace {daysBorrowed} día{daysBorrowed !== 1 ? 's' : ''}
                          </p>
                          <p className="text-xs text-gray-400">
                            {book.borrowedDate?.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  {library.books.filter(book => !book.isAvailable).length === 0 && (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-green-300 mx-auto mb-4" />
                      <h4 className="text-xl font-medium text-gray-900 mb-2">¡Todos los libros están disponibles!</h4>
                      <p className="text-gray-500">No hay préstamos activos en este momento</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LibrarySystemDemo;