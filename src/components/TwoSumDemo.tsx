import React, { useState, useEffect } from 'react';
import { Calculator, Play, RotateCcw, Zap, Clock } from 'lucide-react';
import { twoSum, twoSumBruteForce, generateTestCase } from '../utils/algorithms';

const TwoSumDemo: React.FC = () => {
  const [nums, setNums] = useState<number[]>([2, 7, 11, 15]);
  const [target, setTarget] = useState<number>(9);
  const [result, setResult] = useState<[number, number] | null>(null);
  const [bruteForceResult, setBruteForceResult] = useState<[number, number] | null>(null);
  const [executionTime, setExecutionTime] = useState<{ optimized: number; bruteForce: number }>({ optimized: 0, bruteForce: 0 });
  const [inputArray, setInputArray] = useState<string>('2, 7, 11, 15');
  const [isCalculating, setIsCalculating] = useState(false);

  const parseArray = (input: string): number[] => {
    try {
      return input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    } catch {
      return [];
    }
  };

  const calculateTwoSum = () => {
    setIsCalculating(true);
    
    // Simular un pequeño delay para mostrar el estado de carga
    setTimeout(() => {
      // Algoritmo optimizado
      const startOptimized = performance.now();
      const optimizedResult = twoSum(nums, target);
      const endOptimized = performance.now();

      // Algoritmo de fuerza bruta
      const startBrute = performance.now();
      const bruteResult = twoSumBruteForce(nums, target);
      const endBrute = performance.now();

      setResult(optimizedResult);
      setBruteForceResult(bruteResult);
      setExecutionTime({
        optimized: endOptimized - startOptimized,
        bruteForce: endBrute - startBrute
      });
      setIsCalculating(false);
    }, 300);
  };

  const generateRandomTest = () => {
    const testCase = generateTestCase(Math.floor(Math.random() * 8) + 5);
    setNums(testCase.nums);
    setTarget(testCase.target);
    setInputArray(testCase.nums.join(', '));
    setResult(null);
    setBruteForceResult(null);
  };

  useEffect(() => {
    const parsedNums = parseArray(inputArray);
    if (parsedNums.length > 0) {
      setNums(parsedNums);
    }
  }, [inputArray]);

  const formatResult = (result: [number, number] | null, nums: number[]) => {
    if (!result) return 'No se encontró solución';
    const [i, j] = result;
    return `Índices: [${i}, ${j}] → nums[${i}] + nums[${j}] = ${nums[i]} + ${nums[j]} = ${nums[i] + nums[j]}`;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Calculator className="w-8 h-8 text-green-600 mr-3" />
          <h2 className="text-3xl font-bold text-gray-800">Algoritmo de dos sumas</h2>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Encuentra los índices de dos números en un array que sumen un valor objetivo.
          Comparación entre algoritmo optimizado O(n) y fuerza bruta O(n²).
        </p>
      </div>

      {/* Entrada de datos */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Configuración del Problema</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Array de números (separados por comas)
            </label>
            <input
              type="text"
              value={inputArray}
              onChange={(e) => setInputArray(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="2, 7, 11, 15"
            />
            <div className="mt-2 text-sm text-gray-500">
              Array actual: [{nums.join(', ')}]
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Número objetivo
            </label>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={calculateTwoSum}
            disabled={isCalculating || nums.length < 2}
            className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isCalculating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Calculando...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Ejecutar Algoritmos
              </>
            )}
          </button>

          <button
            onClick={generateRandomTest}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Generar Caso Aleatorio
          </button>
        </div>
      </div>

      {/* Explicación del algoritmo */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-green-800 mb-3 flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            Algoritmo Optimizado O(n)
          </h3>
          <div className="space-y-3 text-sm text-green-700">
            <p><strong>Estrategia:</strong> Usar HashMap para almacenar números visitados</p>
            <p><strong>Complejidad temporal:</strong> O(n) - una sola pasada</p>
            <p><strong>Complejidad espacial:</strong> O(n) - HashMap</p>
            <div className="bg-white p-3 rounded border">
              <code className="text-xs text-gray-800">
                {`for (let i = 0; i < nums.length; i++) {
  const complement = target - nums[i];
  if (map.has(complement)) {
    return [map.get(complement), i];
  }
  map.set(nums[i], i);
}`}
              </code>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <h3 className="text-lg font-semibold text-orange-800 mb-3 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Algoritmo Fuerza Bruta O(n²)
          </h3>
          <div className="space-y-3 text-sm text-orange-700">
            <p><strong>Estrategia:</strong> Probar todas las combinaciones posibles</p>
            <p><strong>Complejidad temporal:</strong> O(n²) - bucles anidados</p>
            <p><strong>Complejidad espacial:</strong> O(1) - sin espacio extra</p>
            <div className="bg-white p-3 rounded border">
              <code className="text-xs text-gray-800">
                {`for (let i = 0; i < nums.length; i++) {
  for (let j = i + 1; j < nums.length; j++) {
    if (nums[i] + nums[j] === target) {
      return [i, j];
    }
  }
}`}
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Resultados */}
      {(result !== null || bruteForceResult !== null) && (
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Resultados</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-semibold text-green-800 mb-2 flex items-center">
                  <Zap className="w-4 h-4 mr-2" />
                  Algoritmo Optimizado
                </h4>
                <p className="text-sm text-green-700 mb-2">
                  {formatResult(result, nums)}
                </p>
                <p className="text-xs text-green-600">
                  Tiempo de ejecución: {executionTime.optimized.toFixed(4)} ms
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h4 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Algoritmo Fuerza Bruta
                </h4>
                <p className="text-sm text-orange-700 mb-2">
                  {formatResult(bruteForceResult, nums)}
                </p>
                <p className="text-xs text-orange-600">
                  Tiempo de ejecución: {executionTime.bruteForce.toFixed(4)} ms
                </p>
              </div>
            </div>
          </div>

          {executionTime.optimized > 0 && executionTime.bruteForce > 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">Análisis de Rendimiento</h4>
              <p className="text-sm text-blue-700">
                El algoritmo optimizado fue{' '}
                <span className="font-semibold">
                  {(executionTime.bruteForce / executionTime.optimized).toFixed(1)}x más rápido
                </span>{' '}
                que la fuerza bruta en este caso.
              </p>
              <p className="text-xs text-blue-600 mt-1">
                * Los tiempos pueden variar según el hardware y la carga del sistema
              </p>
            </div>
          )}
        </div>
      )}

      {/* Casos de prueba predefinidos */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Casos de Prueba Predefinidos</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { nums: [2, 7, 11, 15], target: 9, description: 'Caso básico' },
            { nums: [3, 2, 4], target: 6, description: 'Array pequeño' },
            { nums: [3, 3], target: 6, description: 'Números duplicados' },
            { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9], target: 17, description: 'Array más grande' },
            { nums: [-1, -2, -3, -4, -5], target: -8, description: 'Números negativos' },
            { nums: [0, 4, 3, 0], target: 0, description: 'Con ceros' }
          ].map((testCase, index) => (
            <button
              key={index}
              onClick={() => {
                setNums(testCase.nums);
                setTarget(testCase.target);
                setInputArray(testCase.nums.join(', '));
                setResult(null);
                setBruteForceResult(null);
              }}
              className="p-3 bg-white rounded-lg border hover:border-blue-300 hover:bg-blue-50 transition-colors text-left"
            >
              <div className="font-medium text-gray-800 text-sm">{testCase.description}</div>
              <div className="text-xs text-gray-600 mt-1">
                [{testCase.nums.join(', ')}] → {testCase.target}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TwoSumDemo;