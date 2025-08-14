/**
 * PUNTO 1: Esquema de base de datos para plataforma de blogs
 * 
 * Este archivo contiene el diseño del esquema de base de datos
 * para una plataforma de blogs que admite usuarios, publicaciones,
 * comentarios y etiquetas.
 */

export const DATABASE_SCHEMA = {
  // Tabla de usuarios
  users: {
    tableName: 'users',
    description: 'Almacena información de los usuarios de la plataforma',
    columns: {
      id: {
        type: 'UUID',
        primaryKey: true,
        default: 'gen_random_uuid()',
        description: 'Identificador único del usuario'
      },
      username: {
        type: 'VARCHAR(50)',
        unique: true,
        notNull: true,
        description: 'Nombre de usuario único'
      },
      email: {
        type: 'VARCHAR(255)',
        unique: true,
        notNull: true,
        description: 'Correo electrónico del usuario'
      },
      password: {
        type: 'VARCHAR(255)',
        notNull: true,
        description: 'Contraseña hasheada del usuario'
      },
      first_name: {
        type: 'VARCHAR(100)',
        notNull: true,
        description: 'Nombre del usuario'
      },
      last_name: {
        type: 'VARCHAR(100)',
        notNull: true,
        description: 'Apellido del usuario'
      },
      avatar_url: {
        type: 'TEXT',
        nullable: true,
        description: 'URL del avatar del usuario'
      },
      bio: {
        type: 'TEXT',
        nullable: true,
        description: 'Biografía del usuario'
      },
      is_active: {
        type: 'BOOLEAN',
        default: true,
        description: 'Estado activo del usuario'
      },
      created_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de creación del usuario'
      },
      updated_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de última actualización'
      }
    },
    indexes: [
      'CREATE INDEX idx_users_username ON users(username)',
      'CREATE INDEX idx_users_email ON users(email)',
      'CREATE INDEX idx_users_created_at ON users(created_at)'
    ]
  },

  // Tabla de etiquetas
  tags: {
    tableName: 'tags',
    description: 'Almacena las etiquetas disponibles para categorizar posts',
    columns: {
      id: {
        type: 'UUID',
        primaryKey: true,
        default: 'gen_random_uuid()',
        description: 'Identificador único de la etiqueta'
      },
      name: {
        type: 'VARCHAR(50)',
        unique: true,
        notNull: true,
        description: 'Nombre de la etiqueta'
      },
      slug: {
        type: 'VARCHAR(50)',
        unique: true,
        notNull: true,
        description: 'Slug URL-friendly de la etiqueta'
      },
      description: {
        type: 'TEXT',
        nullable: true,
        description: 'Descripción de la etiqueta'
      },
      color: {
        type: 'VARCHAR(7)',
        default: '#6B7280',
        description: 'Color hexadecimal para la etiqueta'
      },
      created_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de creación de la etiqueta'
      }
    },
    indexes: [
      'CREATE INDEX idx_tags_name ON tags(name)',
      'CREATE INDEX idx_tags_slug ON tags(slug)'
    ]
  },

  // Tabla de publicaciones de blog
  blog_posts: {
    tableName: 'blog_posts',
    description: 'Almacena las publicaciones del blog',
    columns: {
      id: {
        type: 'UUID',
        primaryKey: true,
        default: 'gen_random_uuid()',
        description: 'Identificador único del post'
      },
      title: {
        type: 'VARCHAR(255)',
        notNull: true,
        description: 'Título del post'
      },
      slug: {
        type: 'VARCHAR(255)',
        unique: true,
        notNull: true,
        description: 'Slug URL-friendly del post'
      },
      content: {
        type: 'TEXT',
        notNull: true,
        description: 'Contenido completo del post'
      },
      excerpt: {
        type: 'TEXT',
        nullable: true,
        description: 'Resumen o extracto del post'
      },
      featured_image_url: {
        type: 'TEXT',
        nullable: true,
        description: 'URL de la imagen destacada'
      },
      author_id: {
        type: 'UUID',
        notNull: true,
        foreignKey: 'users(id)',
        onDelete: 'CASCADE',
        description: 'ID del autor del post'
      },
      status: {
        type: 'VARCHAR(20)',
        default: 'draft',
        check: "status IN ('draft', 'published', 'archived')",
        description: 'Estado del post'
      },
      published_at: {
        type: 'TIMESTAMP',
        nullable: true,
        description: 'Fecha de publicación'
      },
      view_count: {
        type: 'INTEGER',
        default: 0,
        description: 'Número de visualizaciones'
      },
      like_count: {
        type: 'INTEGER',
        default: 0,
        description: 'Número de likes'
      },
      created_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de creación'
      },
      updated_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de última actualización'
      }
    },
    indexes: [
      'CREATE INDEX idx_blog_posts_author_id ON blog_posts(author_id)',
      'CREATE INDEX idx_blog_posts_status ON blog_posts(status)',
      'CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at)',
      'CREATE INDEX idx_blog_posts_slug ON blog_posts(slug)',
      'CREATE INDEX idx_blog_posts_created_at ON blog_posts(created_at)'
    ]
  },

  // Tabla de comentarios
  comments: {
    tableName: 'comments',
    description: 'Almacena los comentarios de los posts',
    columns: {
      id: {
        type: 'UUID',
        primaryKey: true,
        default: 'gen_random_uuid()',
        description: 'Identificador único del comentario'
      },
      content: {
        type: 'TEXT',
        notNull: true,
        description: 'Contenido del comentario'
      },
      author_id: {
        type: 'UUID',
        notNull: true,
        foreignKey: 'users(id)',
        onDelete: 'CASCADE',
        description: 'ID del autor del comentario'
      },
      post_id: {
        type: 'UUID',
        notNull: true,
        foreignKey: 'blog_posts(id)',
        onDelete: 'CASCADE',
        description: 'ID del post comentado'
      },
      parent_id: {
        type: 'UUID',
        nullable: true,
        foreignKey: 'comments(id)',
        onDelete: 'CASCADE',
        description: 'ID del comentario padre (para respuestas)'
      },
      is_approved: {
        type: 'BOOLEAN',
        default: true,
        description: 'Estado de aprobación del comentario'
      },
      like_count: {
        type: 'INTEGER',
        default: 0,
        description: 'Número de likes del comentario'
      },
      created_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de creación'
      },
      updated_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de última actualización'
      }
    },
    indexes: [
      'CREATE INDEX idx_comments_author_id ON comments(author_id)',
      'CREATE INDEX idx_comments_post_id ON comments(post_id)',
      'CREATE INDEX idx_comments_parent_id ON comments(parent_id)',
      'CREATE INDEX idx_comments_created_at ON comments(created_at)'
    ]
  },

  // Tabla de relación muchos a muchos entre posts y etiquetas
  post_tags: {
    tableName: 'post_tags',
    description: 'Tabla de relación entre posts y etiquetas',
    columns: {
      id: {
        type: 'UUID',
        primaryKey: true,
        default: 'gen_random_uuid()',
        description: 'Identificador único de la relación'
      },
      post_id: {
        type: 'UUID',
        notNull: true,
        foreignKey: 'blog_posts(id)',
        onDelete: 'CASCADE',
        description: 'ID del post'
      },
      tag_id: {
        type: 'UUID',
        notNull: true,
        foreignKey: 'tags(id)',
        onDelete: 'CASCADE',
        description: 'ID de la etiqueta'
      },
      created_at: {
        type: 'TIMESTAMP',
        default: 'CURRENT_TIMESTAMP',
        description: 'Fecha de creación de la relación'
      }
    },
    constraints: [
      'UNIQUE(post_id, tag_id)'
    ],
    indexes: [
      'CREATE INDEX idx_post_tags_post_id ON post_tags(post_id)',
      'CREATE INDEX idx_post_tags_tag_id ON post_tags(tag_id)'
    ]
  }
};

// SQL para crear las tablas
export const CREATE_TABLES_SQL = `
-- Crear tabla de usuarios
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de etiquetas
CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(50) UNIQUE NOT NULL,
  slug VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  color VARCHAR(7) DEFAULT '#6B7280',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de posts
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  featured_image_url TEXT,
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMP,
  view_count INTEGER DEFAULT 0,
  like_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de comentarios
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  is_approved BOOLEAN DEFAULT true,
  like_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de relación post-tags
CREATE TABLE post_tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(post_id, tag_id)
);

-- Crear índices
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);

CREATE INDEX idx_tags_name ON tags(name);
CREATE INDEX idx_tags_slug ON tags(slug);

CREATE INDEX idx_blog_posts_author_id ON blog_posts(author_id);
CREATE INDEX idx_blog_posts_status ON blog_posts(status);
CREATE INDEX idx_blog_posts_published_at ON blog_posts(published_at);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_created_at ON blog_posts(created_at);

CREATE INDEX idx_comments_author_id ON comments(author_id);
CREATE INDEX idx_comments_post_id ON comments(post_id);
CREATE INDEX idx_comments_parent_id ON comments(parent_id);
CREATE INDEX idx_comments_created_at ON comments(created_at);

CREATE INDEX idx_post_tags_post_id ON post_tags(post_id);
CREATE INDEX idx_post_tags_tag_id ON post_tags(tag_id);
`;