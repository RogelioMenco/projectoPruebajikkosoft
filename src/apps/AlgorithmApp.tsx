import React from 'react';
import { ArrowLeft, Calculator } from 'lucide-react';
import TwoSumDemo from '../components/TwoSumDemo';

interface AlgorithmAppProps {
  onBack: () => void;
}

const AlgorithmApp: React.FC<AlgorithmAppProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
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
              <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-lg mr-3">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Algoritmo de dos sumas</h1>
                <p className="text-sm text-gray-500">Punto 2 - Optimización de Algoritmos</p>
              </div>
            </div>
            <div className="w-32"></div> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TwoSumDemo />
      </main>
    </div>
  );
};

export default AlgorithmApp;