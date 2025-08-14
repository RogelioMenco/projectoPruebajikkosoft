import React, { useState, useEffect } from 'react';
import { FileText, Users, Tag, MessageCircle, Plus, Search, Edit, Trash2, Eye, Heart, Calendar, User, Database, ArrowLeft, ArrowRight, Send, Reply } from 'lucide-react';
import { DATABASE_SCHEMA, CREATE_TABLES_SQL } from '../data/databaseSchema';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  status: 'draft' | 'published' | 'archived';
  publishedAt?: Date;
  viewCount: number;
  likeCount: number;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  featuredImage?: string;
}

interface BlogUser {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  bio?: string;
  createdAt: Date;
}

interface Comment {
  id: string;
  content: string;
  authorId: string;
  postId: string;
  createdAt: Date;
  parentId?: string;
  likeCount: number;
}

interface BlogTag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  color: string;
  createdAt: Date;
}

const BlogSystem: React.FC = () => {
  const [activeView, setActiveView] = useState<'blog' | 'admin' | 'database'>('blog');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [users, setUsers] = useState<BlogUser[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  // Inicializar con datos de ejemplo
  useEffect(() => {
    // Usuarios de ejemplo
    const sampleUsers: BlogUser[] = [
      {
        id: 'user_1',
        username: 'admin',
        email: 'admin@jikkosoft.com',
        firstName: 'Ana',
        lastName: 'García',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        bio: 'Desarrolladora Full Stack especializada en React y Node.js',
        createdAt: new Date('2024-01-01')
      },
      {
        id: 'user_2',
        username: 'editor',
        email: 'editor@jikkosoft.com',
        firstName: 'Carlos',
        lastName: 'López',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        bio: 'Editor técnico y especialista en algoritmos',
        createdAt: new Date('2024-01-15')
      },
      {
        id: 'user_3',
        username: 'writer',
        email: 'writer@jikkosoft.com',
        firstName: 'María',
        lastName: 'Rodríguez',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        bio: 'Escritora técnica y arquitecta de software',
        createdAt: new Date('2024-02-01')
      }
    ];

    // Etiquetas de ejemplo
    const sampleTags: BlogTag[] = [
      {
        id: 'tag_1',
        name: 'JavaScript',
        slug: 'javascript',
        description: 'Artículos sobre JavaScript y frameworks',
        color: '#F7DF1E',
        createdAt: new Date('2024-01-01')
      },
      {
        id: 'tag_2',
        name: 'React',
        slug: 'react',
        description: 'Tutoriales y tips de React',
        color: '#61DAFB',
        createdAt: new Date('2024-01-01')
      },
      {
        id: 'tag_3',
        name: 'TypeScript',
        slug: 'typescript',
        description: 'Programación con TypeScript',
        color: '#3178C6',
        createdAt: new Date('2024-01-01')
      },
      {
        id: 'tag_4',
        name: 'Tutorial',
        slug: 'tutorial',
        description: 'Guías paso a paso',
        color: '#10B981',
        createdAt: new Date('2024-01-01')
      },
      {
        id: 'tag_5',
        name: 'Base de Datos',
        slug: 'database',
        description: 'Diseño y optimización de BD',
        color: '#8B5CF6',
        createdAt: new Date('2024-01-01')
      }
    ];

    // Posts de ejemplo
    const samplePosts: BlogPost[] = [
      {
        id: 'post_1',
        title: 'Introducción a React con TypeScript',
        content: `React es una biblioteca de JavaScript para construir interfaces de usuario. En este artículo exploraremos cómo usar React con TypeScript para crear aplicaciones más robustas y mantenibles.

## ¿Por qué TypeScript?

TypeScript añade tipado estático a JavaScript, lo que nos permite:
- Detectar errores en tiempo de compilación
- Mejor autocompletado en el IDE
- Refactoring más seguro
- Documentación implícita del código

## Configuración inicial

Para crear un proyecto de React con TypeScript:

\`\`\`bash
npx create-react-app mi-app --template typescript
\`\`\`

Esto creará un proyecto con toda la configuración necesaria.

## Componentes con TypeScript

Aquí un ejemplo de un componente funcional con TypeScript:

\`\`\`typescript
interface Props {
  title: string;
  count: number;
  onIncrement: () => void;
}

const Counter: React.FC<Props> = ({ title, count, onIncrement }) => {
  return (
    <div>
      <h2>{title}</h2>
      <p>Contador: {count}</p>
      <button onClick={onIncrement}>Incrementar</button>
    </div>
  );
};
\`\`\`

## Hooks con TypeScript

Los hooks también se benefician del tipado:

\`\`\`typescript
const [user, setUser] = useState<User | null>(null);
const [loading, setLoading] = useState<boolean>(false);
\`\`\`

## Conclusión

TypeScript con React nos proporciona una base sólida para desarrollar aplicaciones escalables y mantenibles.`,
        excerpt: 'Aprende a combinar React con TypeScript para crear aplicaciones más robustas y mantenibles.',
        authorId: 'user_1',
        status: 'published',
        publishedAt: new Date('2024-01-10'),
        viewCount: 1250,
        likeCount: 89,
        createdAt: new Date('2024-01-08'),
        updatedAt: new Date('2024-01-10'),
        tags: ['tag_2', 'tag_3', 'tag_4'],
        featuredImage: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop'
      },
      {
        id: 'post_2',
        title: 'Diseño de Esquemas de Base de Datos para Aplicaciones Web',
        content: `El diseño de una base de datos es uno de los aspectos más críticos en el desarrollo de aplicaciones web. Un buen esquema puede hacer la diferencia entre una aplicación escalable y una que colapsa bajo presión.

## Principios Fundamentales

### 1. Normalización
La normalización nos ayuda a eliminar redundancia y mantener la integridad de los datos:

- **Primera Forma Normal (1NF)**: Eliminar grupos repetitivos
- **Segunda Forma Normal (2NF)**: Eliminar dependencias parciales
- **Tercera Forma Normal (3NF)**: Eliminar dependencias transitivas

### 2. Relaciones
Las relaciones entre tablas son fundamentales:

- **Uno a Uno (1:1)**: Un usuario tiene un perfil
- **Uno a Muchos (1:N)**: Un usuario tiene muchos posts
- **Muchos a Muchos (N:M)**: Posts tienen muchas etiquetas

## Ejemplo Práctico: Blog

Para un sistema de blog necesitamos:

\`\`\`sql
-- Tabla de usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de posts
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

## Índices y Optimización

Los índices son cruciales para el rendimiento:

\`\`\`sql
CREATE INDEX idx_posts_author ON blog_posts(author_id);
CREATE INDEX idx_posts_created_at ON blog_posts(created_at);
\`\`\`

## Mejores Prácticas

1. **Usar UUIDs** para claves primarias en sistemas distribuidos
2. **Implementar soft deletes** para mantener integridad referencial
3. **Agregar timestamps** para auditoría
4. **Usar constraints** para validación a nivel de BD

## Conclusión

Un buen diseño de base de datos es la base de cualquier aplicación exitosa. Invertir tiempo en el diseño inicial ahorra horas de refactoring posterior.`,
        excerpt: 'Aprende los principios fundamentales para diseñar esquemas de base de datos escalables y eficientes.',
        authorId: 'user_3',
        status: 'published',
        publishedAt: new Date('2024-01-15'),
        viewCount: 890,
        likeCount: 67,
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-15'),
        tags: ['tag_5', 'tag_4'],
        featuredImage: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop'
      },
      {
        id: 'post_3',
        title: 'Algoritmos de Búsqueda: De la Teoría a la Práctica',
        content: `Los algoritmos de búsqueda son fundamentales en programación. En este artículo veremos diferentes implementaciones y cuándo usar cada una.

## Búsqueda Lineal

La búsqueda lineal es el algoritmo más simple:

\`\`\`javascript
function busquedaLineal(arr, objetivo) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === objetivo) {
      return i;
    }
  }
  return -1;
}
\`\`\`

**Complejidad**: O(n)
**Uso**: Arrays pequeños o no ordenados

## Búsqueda Binaria

Para arrays ordenados, la búsqueda binaria es más eficiente:

\`\`\`javascript
function busquedaBinaria(arr, objetivo) {
  let izquierda = 0;
  let derecha = arr.length - 1;
  
  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    
    if (arr[medio] === objetivo) {
      return medio;
    } else if (arr[medio] < objetivo) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }
  
  return -1;
}
\`\`\`

**Complejidad**: O(log n)
**Uso**: Arrays grandes y ordenados

## Algoritmo de dos sumas

Un problema clásico de entrevistas:

\`\`\`javascript
function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return null;
}
\`\`\`

**Complejidad**: O(n)
**Espacio**: O(n)

## Comparación de Rendimiento

| Algoritmo | Mejor Caso | Caso Promedio | Peor Caso |
|-----------|------------|---------------|-----------|
| Lineal    | O(1)       | O(n)          | O(n)      |
| Binaria   | O(1)       | O(log n)      | O(log n)  |
| Two Sum   | O(n)       | O(n)          | O(n)      |

## Conclusión

La elección del algoritmo correcto depende del contexto. Considera el tamaño de los datos, si están ordenados, y las restricciones de tiempo y espacio.`,
        excerpt: 'Explora diferentes algoritmos de búsqueda y aprende cuándo usar cada uno para optimizar el rendimiento.',
        authorId: 'user_2',
        status: 'published',
        publishedAt: new Date('2024-01-20'),
        viewCount: 1100,
        likeCount: 95,
        createdAt: new Date('2024-01-18'),
        updatedAt: new Date('2024-01-20'),
        tags: ['tag_1', 'tag_4'],
        featuredImage: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop'
      }
    ];

    // Comentarios de ejemplo
    const sampleComments: Comment[] = [
      {
        id: 'comment_1',
        content: 'Excelente artículo! Me ayudó mucho a entender TypeScript con React. ¿Podrías hacer un seguimiento sobre hooks avanzados?',
        authorId: 'user_2',
        postId: 'post_1',
        createdAt: new Date('2024-01-11'),
        likeCount: 12
      },
      {
        id: 'comment_2',
        content: 'Muy clara la explicación sobre interfaces. Justo lo que necesitaba para mi proyecto actual.',
        authorId: 'user_3',
        postId: 'post_1',
        createdAt: new Date('2024-01-12'),
        likeCount: 8
      },
      {
        id: 'comment_3',
        content: 'El diseño de BD que propones es muy sólido. ¿Has considerado agregar particionamiento para tablas grandes?',
        authorId: 'user_1',
        postId: 'post_2',
        createdAt: new Date('2024-01-16'),
        likeCount: 15
      },
      {
        id: 'comment_4',
        content: 'Gracias por el ejemplo del Two Sum. La optimización con HashMap es brillante.',
        authorId: 'user_3',
        postId: 'post_3',
        createdAt: new Date('2024-01-21'),
        likeCount: 6
      },
      {
        id: 'comment_5',
        content: 'Me encanta cómo explicas la complejidad temporal. Muy didáctico.',
        authorId: 'user_1',
        postId: 'post_3',
        createdAt: new Date('2024-01-22'),
        likeCount: 4
      }
    ];

    setUsers(sampleUsers);
    setTags(sampleTags);
    setPosts(samplePosts);
    setComments(sampleComments);
  }, []);

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : 'Usuario desconocido';
  };

  const getUser = (userId: string) => {
    return users.find(u => u.id === userId);
  };

  const getTagName = (tagId: string) => {
    const tag = tags.find(t => t.id === tagId);
    return tag ? tag.name : 'Etiqueta desconocida';
  };

  const getTagColor = (tagId: string) => {
    const tag = tags.find(t => t.id === tagId);
    return tag ? tag.color : '#6B7280';
  };

  const getPostComments = (postId: string) => {
    return comments.filter(c => c.postId === postId && !c.parentId);
  };

  const getCommentReplies = (commentId: string) => {
    return comments.filter(c => c.parentId === commentId);
  };

  const handleAddComment = (postId: string, content: string, parentId?: string) => {
    const newCommentObj: Comment = {
      id: `comment_${Date.now()}`,
      content,
      authorId: 'user_1', // Usuario actual simulado
      postId,
      parentId,
      createdAt: new Date(),
      likeCount: 0
    };

    setComments(prev => [...prev, newCommentObj]);
    setNewComment('');
    setReplyingTo(null);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag && post.status === 'published';
  });

  const formatContent = (content: string) => {
    // Simple markdown-like formatting
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-gray-800 mt-6 mb-3">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-xl font-semibold text-gray-800 mt-4 mb-2">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('```')) {
          return null; // Skip code block markers for now
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="ml-4 text-gray-700">{line.replace('- ', '')}</li>;
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="text-gray-700 mb-3 leading-relaxed">{line}</p>;
      });
  };

  if (activeView === 'database') {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveView('blog')}
            className="flex items-center px-4 py-2 text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Blog
          </button>
          <div className="flex items-center">
            <Database className="w-6 h-6 text-indigo-600 mr-2" />
            <h2 className="text-2xl font-bold text-gray-800">Esquema de Base de Datos</h2>
          </div>
        </div>

        {/* Esquema de BD integrado */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-xl font-semibold mb-4">Esquema Utilizado en este Blog</h3>
          <p className="text-gray-600 mb-6">
            Este es el esquema de base de datos que sustenta el sistema de blogs que estás viendo.
            Incluye todas las tablas, relaciones e índices necesarios para un blog completo.
          </p>

          {/* Diagrama simplificado */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {Object.entries(DATABASE_SCHEMA).map(([key, table]) => (
              <div key={key} className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <h4 className="font-semibold text-indigo-800 mb-2 flex items-center">
                  <FileText className="w-4 h-4 mr-1" />
                  {table.tableName}
                </h4>
                <div className="space-y-1 text-sm">
                  {Object.entries(table.columns).slice(0, 4).map(([colName, colInfo]: [string, any]) => (
                    <div key={colName} className="flex items-center text-indigo-700">
                      {colInfo.primaryKey && <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>}
                      {colInfo.foreignKey && <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>}
                      {!colInfo.primaryKey && !colInfo.foreignKey && <span className="w-2 h-2 bg-gray-300 rounded-full mr-2"></span>}
                      <span className="truncate">{colName}</span>
                    </div>
                  ))}
                  {Object.keys(table.columns).length > 4 && (
                    <div className="text-indigo-500 text-xs">
                      +{Object.keys(table.columns).length - 4} más...
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* SQL Script */}
          <div className="bg-gray-900 rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-gray-800">
              <h4 className="text-lg font-semibold text-white">Script SQL Completo</h4>
            </div>
            <div className="p-6 overflow-x-auto max-h-96">
              <pre className="text-green-400 text-sm leading-relaxed">
                <code>{CREATE_TABLES_SQL}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedPost) {
    const postComments = getPostComments(selectedPost.id);
    const author = getUser(selectedPost.authorId);

    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header del post */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center px-4 py-2 text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al blog
          </button>
          <button
            onClick={() => setActiveView('database')}
            className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <Database className="w-4 h-4 mr-2" />
            Ver Esquema BD
          </button>
        </div>

        {/* Contenido del post */}
        <article className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {selectedPost.featuredImage && (
            <img
              src={selectedPost.featuredImage}
              alt={selectedPost.title}
              className="w-full h-64 object-cover"
            />
          )}
          
          <div className="p-8">
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedPost.title}</h1>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {author?.avatar && (
                    <img
                      src={author.avatar}
                      alt={author.firstName}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-gray-900">{getUserName(selectedPost.authorId)}</p>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {selectedPost.publishedAt?.toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {selectedPost.viewCount} vistas
                      </span>
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {selectedPost.likeCount} likes
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {selectedPost.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPost.tags.map(tagId => (
                    <span
                      key={tagId}
                      className="px-3 py-1 rounded-full text-sm font-medium text-white"
                      style={{ backgroundColor: getTagColor(tagId) }}
                    >
                      {getTagName(tagId)}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="prose prose-lg max-w-none">
              {formatContent(selectedPost.content)}
            </div>
          </div>
        </article>

        {/* Sección de comentarios */}
        <div className="bg-white rounded-xl shadow-sm border p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <MessageCircle className="w-6 h-6 mr-2" />
            Comentarios ({postComments.length})
          </h3>

          {/* Formulario para nuevo comentario */}
          <div className="mb-8">
            <div className="flex space-x-4">
              <img
                src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop"
                alt="Tu avatar"
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Escribe tu comentario..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-end mt-3">
                  <button
                    onClick={() => handleAddComment(selectedPost.id, newComment)}
                    disabled={!newComment.trim()}
                    className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Comentar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lista de comentarios */}
          <div className="space-y-6">
            {postComments.map(comment => {
              const commentAuthor = getUser(comment.authorId);
              const replies = getCommentReplies(comment.id);

              return (
                <div key={comment.id} className="space-y-4">
                  <div className="flex space-x-4">
                    {commentAuthor?.avatar && (
                      <img
                        src={commentAuthor.avatar}
                        alt={commentAuthor.firstName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">
                            {getUserName(comment.authorId)}
                          </h4>
                          <span className="text-sm text-gray-500">
                            {comment.createdAt.toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-3">{comment.content}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <button className="flex items-center text-gray-500 hover:text-indigo-600 transition-colors">
                            <Heart className="w-4 h-4 mr-1" />
                            {comment.likeCount}
                          </button>
                          <button
                            onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                            className="flex items-center text-gray-500 hover:text-indigo-600 transition-colors"
                          >
                            <Reply className="w-4 h-4 mr-1" />
                            Responder
                          </button>
                        </div>
                      </div>

                      {/* Formulario de respuesta */}
                      {replyingTo === comment.id && (
                        <div className="mt-4 ml-4">
                          <div className="flex space-x-3">
                            <img
                              src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=40&h=40&fit=crop"
                              alt="Tu avatar"
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Escribe tu respuesta..."
                                rows={2}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-sm"
                              />
                              <div className="flex justify-end mt-2 space-x-2">
                                <button
                                  onClick={() => setReplyingTo(null)}
                                  className="px-4 py-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                                >
                                  Cancelar
                                </button>
                                <button
                                  onClick={() => handleAddComment(selectedPost.id, newComment, comment.id)}
                                  disabled={!newComment.trim()}
                                  className="px-4 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                                >
                                  Responder
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Respuestas */}
                      {replies.length > 0 && (
                        <div className="mt-4 ml-4 space-y-3">
                          {replies.map(reply => {
                            const replyAuthor = getUser(reply.authorId);
                            return (
                              <div key={reply.id} className="flex space-x-3">
                                {replyAuthor?.avatar && (
                                  <img
                                    src={replyAuthor.avatar}
                                    alt={replyAuthor.firstName}
                                    className="w-8 h-8 rounded-full object-cover"
                                  />
                                )}
                                <div className="flex-1">
                                  <div className="bg-gray-100 rounded-lg p-3">
                                    <div className="flex items-center justify-between mb-1">
                                      <h5 className="font-medium text-gray-900 text-sm">
                                        {getUserName(reply.authorId)}
                                      </h5>
                                      <span className="text-xs text-gray-500">
                                        {reply.createdAt.toLocaleDateString()}
                                      </span>
                                    </div>
                                    <p className="text-gray-700 text-sm">{reply.content}</p>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header del blog */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-indigo-600 mr-3" />
          <h1 className="text-4xl font-bold text-gray-900">Blog Técnico Jikkosoft</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Artículos sobre desarrollo, algoritmos, bases de datos y mejores prácticas en programación
        </p>
      </div>

      {/* Navegación y filtros */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setActiveView('database')}
            className="flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
          >
            <Database className="w-4 h-4 mr-2" />
            Ver Esquema BD
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Buscar artículos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">Todas las etiquetas</option>
            {tags.map(tag => (
              <option key={tag.id} value={tag.id}>{tag.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Lista de posts */}
      <div className="grid gap-8">
        {filteredPosts.map(post => {
          const author = getUser(post.authorId);
          const postComments = getPostComments(post.id);

          return (
            <article
              key={post.id}
              className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
              onClick={() => setSelectedPost(post)}
            >
              <div className="md:flex">
                {post.featuredImage && (
                  <div className="md:w-1/3">
                    <img
                      src={post.featuredImage}
                      alt={post.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                )}
                <div className={`p-6 ${post.featuredImage ? 'md:w-2/3' : 'w-full'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {author?.avatar && (
                        <img
                          src={author.avatar}
                          alt={author.firstName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{getUserName(post.authorId)}</p>
                        <p className="text-sm text-gray-500">{post.publishedAt?.toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {post.viewCount}
                      </span>
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {post.likeCount}
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {postComments.length}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map(tagId => (
                        <span
                          key={tagId}
                          className="px-2 py-1 rounded text-xs font-medium text-white"
                          style={{ backgroundColor: getTagColor(tagId) }}
                        >
                          {getTagName(tagId)}
                        </span>
                      ))}
                      {post.tags.length > 3 && (
                        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-200 text-gray-700">
                          +{post.tags.length - 3} más
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center text-indigo-600 font-medium">
                      Leer más
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No se encontraron artículos</h3>
          <p className="text-gray-500">Intenta con otros términos de búsqueda o etiquetas</p>
        </div>
      )}
    </div>
  );
};

export default BlogSystem;