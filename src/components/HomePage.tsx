import React from 'react';
import { Database, Calculator, Library, FileText, ArrowRight, Code, Zap, BookOpen } from 'lucide-react';

interface HomePageProps {
  onNavigate: (section: 'database' | 'algorithm' | 'library' | 'blog') => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const applications = [
    {
      id: 'blog' as const,
      title: 'Blog Completo',
      subtitle: 'Puntos 1 - Blog Completo',
      description: 'Blog funcional con esquema de BD integrado, posts, comentarios anidados, etiquetas y sistema completo de gestión.',
      icon: FileText,
      color: 'indigo',
      features: ['Blog real', 'Esquema BD', 'Comentarios anidados', 'Vista completa'],
      gradient: 'from-indigo-500 to-indigo-600'
    },
    {
      id: 'algorithm' as const,
      title: 'Algoritmo de dos sumas',
      subtitle: 'Punto 2 - Algoritmos',
      description: 'Implementación y comparación de algoritmos para encontrar dos números que sumen un objetivo específico.',
      icon: Calculator,
      color: 'green',
      features: ['Algoritmo O(n)', 'Comparación O(n²)', 'Casos de prueba', 'Análisis de rendimiento'],
      gradient: 'from-green-500 to-green-600'
    },
    {
      id: 'library' as const,
      title: 'Sistema de Biblioteca',
      subtitle: 'Punto 3 - POO',
      description: 'Sistema completo de gestión de bibliotecas implementado con programación orientada a objetos.',
      icon: Library,
      color: 'purple',
      features: ['Clases TypeScript', 'Gestión de libros', 'Control de miembros', 'Operaciones de préstamo'],
      gradient: 'from-purple-500 to-purple-600'
    }
    
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-800',
        icon: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700',
        feature: 'bg-blue-100 text-blue-700'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-800',
        icon: 'text-green-600',
        button: 'bg-green-600 hover:bg-green-700',
        feature: 'bg-green-100 text-green-700'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-800',
        icon: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700',
        feature: 'bg-purple-100 text-purple-700'
      },
      indigo: {
        bg: 'bg-indigo-50',
        border: 'border-indigo-200',
        text: 'text-indigo-800',
        icon: 'text-indigo-600',
        button: 'bg-indigo-600 hover:bg-indigo-700',
        feature: 'bg-indigo-100 text-indigo-700'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg">
                <Code className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Prueba Técnica
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Jikkosoft</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Implementación completa de los 3 puntos solicitados para la posición de 
              <span className="font-semibold text-gray-800"> Software Engineer Semi Senior</span>
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                React + TypeScript
              </div>
              <div className="flex items-center">
                <Database className="w-4 h-4 mr-2 text-blue-500" />
                PostgreSQL
              </div>
              <div className="flex items-center">
                <BookOpen className="w-4 h-4 mr-2 text-green-500" />
                POO + Algoritmos
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Aplicaciones Desarrolladas</h2>
          <p className="text-lg text-gray-600">
            Cada aplicación demuestra diferentes aspectos técnicos y de diseño
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {applications.map((app) => {
            const colors = getColorClasses(app.color);
            const IconComponent = app.icon;
            
            return (
              <div
                key={app.id}
                className={`${colors.bg} ${colors.border} border-2 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:scale-105 group`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className={`p-3 bg-gradient-to-r ${app.gradient} rounded-xl shadow-lg group-hover:shadow-xl transition-shadow`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="ml-4">
                      <h3 className={`text-xl font-bold ${colors.text}`}>{app.title}</h3>
                      <p className="text-gray-600 text-sm">{app.subtitle}</p>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  {app.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 mb-3">Características principales:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {app.features.map((feature, index) => (
                      <div
                        key={index}
                        className={`${colors.feature} px-3 py-2 rounded-lg text-xs font-medium`}
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate(app.id)}
                  className={`w-full ${colors.button} text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center group-hover:shadow-lg`}
                >
                  Abrir Aplicación
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Technical Stack */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Stack Tecnológico</h2>
            <p className="text-gray-400">Tecnologías modernas utilizadas en el desarrollo</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: 'React 18', description: 'Framework frontend', icon: '⚛️' },
              { name: 'TypeScript', description: 'Tipado estático', icon: '🔷' },
              { name: 'Tailwind CSS', description: 'Estilos utilitarios', icon: '🎨' },
              { name: 'Vite', description: 'Build tool moderno', icon: '⚡' }
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{tech.name}</h3>
                <p className="text-gray-400 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white border-t py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600">
              Desarrollado por el Ingeniero Rogelio Menco para la prueba técnica de Jikkosoft
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Todos los puntos implementados con código limpio y arquitectura escalable
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;