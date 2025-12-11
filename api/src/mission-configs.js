// ============================================================================
// CONFIGURACIÓN DE MISIONES - PERSONALIZA AQUÍ TUS ACTIVIDADES
// ============================================================================

// ----------------------------------------------------------------------------
// 1. PLANTILLAS DE MISIONES
// Define la estructura de tus misiones con placeholders que se reemplazarán
// con valores específicos de cada ecuación/problema
// ----------------------------------------------------------------------------
export const missionTemplates = {
  // Misión 1: Define tu primera actividad
  m1: {
    name: 'Misión 1: Título de tu Misión',
    description: 'Descripción de la misión. Puedes usar placeholders como {function}, {value}, etc.',
    hints: [
      '🔍 Pista 1: Primera ayuda con {placeholder}',
      '📍 Pista 2: Segunda ayuda más específica',
      '🎯 Pista 3: Pista final con la solución casi completa'
    ]
  },
  
  // Misión 2: Define tu segunda actividad
  m2: {
    name: 'Misión 2: Título de tu Segunda Misión',
    description: 'Descripción de la segunda misión con {placeholders} dinámicos',
    hints: [
      '🔍 Pista 1: Primera ayuda',
      '📍 Pista 2: Segunda ayuda',
      '🎯 Pista 3: Tercera ayuda'
    ]
  },
  
  // Misión 3: Define tu tercera actividad
  m3: {
    name: 'Misión 3: Título de tu Tercera Misión',
    description: 'Descripción de la tercera misión',
    hints: [
      '🔍 Pista 1: Primera ayuda',
      '📍 Pista 2: Segunda ayuda',
      '🎯 Pista 3: Tercera ayuda'
    ]
  }
};

// ----------------------------------------------------------------------------
// 2. CONJUNTOS DE VALORES
// Define los valores concretos para cada misión
// Puedes crear múltiples conjuntos (básico, intermedio, avanzado, etc.)
// ----------------------------------------------------------------------------
export const equationSets = {
  // Conjunto básico - Nivel fácil
  basic: [
    {
      key: 'm1',
      // Agrega aquí todos los valores que necesites
      // Estos valores reemplazarán los {placeholders} en las plantillas
      // Ejemplo para ecuaciones:
      function: 'x^2-2x-3',
      a: 1,
      b: -2,
      c: -3,
      // O valores personalizados para tu taller:
      value1: 'ejemplo',
      value2: 42,
      // Puedes agregar tantos campos como necesites
    },
    {
      key: 'm2',
      function: 'x^2-4x+4',
      a: 1,
      b: -4,
      c: 4,
    },
    {
      key: 'm3',
      function: 'x^2-6x+8',
      a: 1,
      b: -6,
      c: 8,
    }
  ],
  
  // Puedes agregar más conjuntos para diferentes niveles
  intermediate: [
    {
      key: 'm1',
      // Valores para nivel intermedio
    },
    {
      key: 'm2',
      // ...
    },
    {
      key: 'm3',
      // ...
    }
  ]
};

// ----------------------------------------------------------------------------
// 3. FUNCIÓN GENERADORA DE MISIONES
// Esta función combina las plantillas con los valores específicos
// No necesitas modificar esta función a menos que quieras cambiar la lógica
// ----------------------------------------------------------------------------
export function generateMissions(equationSet = 'basic') {
  const equations = equationSets[equationSet];
  if (!equations) {
    throw new Error(`Conjunto de ecuaciones '${equationSet}' no encontrado`);
  }
  
  const missions = [];
  
  equations.forEach(eq => {
    const template = missionTemplates[eq.key];
    if (!template) {
      throw new Error(`Plantilla para '${eq.key}' no encontrada`);
    }
    
    // Función auxiliar para reemplazar placeholders
    const replacePlaceholders = (text, values) => {
      let result = text;
      Object.keys(values).forEach(key => {
        const placeholder = `{${key}}`;
        result = result.replace(new RegExp(placeholder, 'g'), values[key]);
      });
      return result;
    };
    
    const mission = {
      key: eq.key,
      name: template.name,
      func: eq.function || '',
      description: replacePlaceholders(template.description, eq),
      hints: template.hints.map(hint => replacePlaceholders(hint, eq))
    };
    
    missions.push(mission);
  });
  
  return missions;
}

// ----------------------------------------------------------------------------
// 4. CONFIGURACIÓN DE LA FASE FINAL
// Define los valores para la fase final del taller
// ----------------------------------------------------------------------------
export function getFinalTarget(equationSet = 'basic') {
  const finalTargets = {
    basic: {
      polynomial: 'x^2-4x+4',  // Cambia esto por tu problema final
      factored: '(x-2)^2',     // Forma factorizada (si aplica)
      description: 'Descripción de la fase final',
      public: { 
        hints: [
          'Primera pista para la fase final',
          'Segunda pista para la fase final',
          'Tercera pista para la fase final'
        ]
      }
    },
    intermediate: {
      polynomial: 'x^2-2x+1',
      factored: '(x-1)^2',
      description: 'Fase final nivel intermedio',
      public: { 
        hints: [
          'Pista 1 nivel intermedio',
          'Pista 2 nivel intermedio',
          'Pista 3 nivel intermedio'
        ]
      }
    }
  };
  
  return finalTargets[equationSet] || finalTargets.basic;
}

// ----------------------------------------------------------------------------
// EJEMPLOS DE USO:
// ----------------------------------------------------------------------------
// const missions = generateMissions('basic');  // Obtiene misiones del nivel básico
// const finalTarget = getFinalTarget('basic'); // Obtiene configuración de fase final
