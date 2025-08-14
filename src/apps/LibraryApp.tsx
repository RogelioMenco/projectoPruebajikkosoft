import React from 'react';
import { ArrowLeft, Library } from 'lucide-react';
import LibrarySystemDemo from '../components/LibrarySystem';

interface LibraryAppProps {
  onBack: () => void;
}

const LibraryApp: React.FC<LibraryAppProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors rounded-lg hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al inicio
            </button>
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg mr-3">
                <Library className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Sistema de Biblioteca</h1>
                <p className="text-sm text-gray-500">Punto 3a - Programación Orientada a Objetos</p>
              </div>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LibrarySystemDemo />
      </main>
    </div>
  );
};

export default LibraryApp;