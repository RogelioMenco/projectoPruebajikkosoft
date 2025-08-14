/**
 * PUNTO 2: Función que encuentra dos números que suman un objetivo
 * 
 * Toma una lista de enteros y un entero de destino,
 * devuelve los índices de los dos números que sumados dan el resultado del entero destino.
 * 
 * Complejidad: O(n) usando HashMap
 * 
 * @param nums - Array de números enteros
 * @param target - Número objetivo a alcanzar con la suma
 * @returns Array con los índices de los dos números, o null si no se encuentra solución
 */
export function twoSum(nums: number[], target: number): [number, number] | null {
  const numMap = new Map<number, number>();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (numMap.has(complement)) {
      const complementIndex = numMap.get(complement)!;
      return [complementIndex, i];
    }
    
    numMap.set(nums[i], i);
  }
  
  return null;
}

/**
 * Versión alternativa con fuerza bruta para comparación
 * Complejidad: O(n²)
 */
export function twoSumBruteForce(nums: number[], target: number): [number, number] | null {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return null;
}

/**
 * Función para generar casos de prueba aleatorios
 */
export function generateTestCase(size: number = 10): { nums: number[], target: number } {
  const nums = Array.from({ length: size }, () => Math.floor(Math.random() * 100) - 50);
  
  // Asegurar que existe al menos una solución
  const index1 = Math.floor(Math.random() * nums.length);
  let index2 = Math.floor(Math.random() * nums.length);
  while (index2 === index1) {
    index2 = Math.floor(Math.random() * nums.length);
  }
  
  const target = nums[index1] + nums[index2];
  
  return { nums, target };
}