# 🎨 Guía de Personalización - Misión Template

## 📝 Personalizar tus Misiones

### Paso 1: Define tus Plantillas de Misiones

Abre `api/src/mission-configs.js` y edita las plantillas:

```javascript
export const missionTemplates = {
  m1: {
    name: 'Misión 1: [Tu Título]',
    description: '[Descripción con {placeholders}]',
    hints: [
      '🔍 Pista 1: [Primera ayuda]',
      '📍 Pista 2: [Segunda ayuda]',
      '🎯 Pista 3: [Solución casi completa]'
    ]
  },
  // ... m2, m3
};
```

**Placeholders disponibles**: Cualquier valor que definas en `equationSets` puede usarse como `{nombre_del_campo}`.

### Paso 2: Define los Valores Específicos

En el mismo archivo, edita `equationSets`:

```javascript
export const equationSets = {
  basic: [
    {
      key: 'm1',
      // Agrega todos los campos que necesites
      campo1: 'valor1',
      campo2: 123,
      // etc.
    },
    // ... más misiones
  ]
};
```

### Paso 3: Personaliza la Validación

Edita `api/src/validators.js` para definir cómo validar las respuestas:

```javascript
export function validateMission1(answer, mission) {
  // Tu lógica de validación
  // Retorna true si es correcta, false si no
}
```

## 🎯 Personalizar Campos de Respuesta

### Campos Simples

Por defecto, cada misión tiene estos campos en `MissionBox.jsx`:
- `answer1`: Campo de texto/número
- `answer2`: Campo de texto/número  
- `answer3`: Campo de texto/número

### Agregar Campos Personalizados

Edita `web/src/components/team/MissionBox.jsx`:

```jsx
// Agregar más campos al estado
const [answers, setAnswers] = useState({
  answer1: '',
  answer2: '',
  answer3: '',
  answer4: '',  // Nuevo campo
  customField: '',  // Campo personalizado
});

// Agregar inputs en el JSX
<Input
  label="Tu Campo Personalizado"
  value={answers.customField}
  onChange={(e) => handleAnswerChange('customField', e.target.value)}
/>
```

### Validación en el Backend

En `api/src/validators.js`, accede a los campos:

```javascript
export function validateMission1(answer, mission) {
  const { answer1, answer2, answer3, customField } = answer;
  
  // Tu lógica de validación
  if (customField === 'valor_esperado') {
    return true;
  }
  
  return false;
}
```

## 🎨 Personalizar la Interfaz

### Colores y Estilos

Edita los componentes en `web/src/components/common/` para cambiar:
- Colores principales
- Tipografía
- Espaciado
- Animaciones

Ejemplo en `Button.jsx`:
```jsx
background: ${props => props.primary ? '#tu-color' : '#otro-color'};
```

### Logo y Marca

1. Reemplaza los archivos en `web/src/assets/`
2. Edita `Logo.jsx` y `UniversityLogo.jsx`

### Textos e Instrucciones

Busca y reemplaza los textos en:
- `web/src/components/common/HelpSection.jsx`
- `web/src/components/team/TeamView.jsx`
- `web/src/components/teacher/TeacherView.jsx`

## ⚙️ Configurar Puntuación

Edita `api/src/index.js`:

```javascript
const MAX_POINTS_PER_MISSION = 100;  // Puntos base por misión
const HINT_PENALTY_PERCENT = 0.20;   // 20% de penalización por pista
const HINT_MAX_PENALTY = 0.60;       // Máximo 60% de penalización
```

## 🕐 Configurar Tiempos

Los tiempos se configuran desde la vista del profesor, pero puedes cambiar los valores por defecto en `web/src/components/teacher/TimerConfig.jsx`:

```javascript
const [timers, setTimers] = useState({
  m1: 15,  // 15 minutos por defecto
  m2: 20,
  m3: 25,
  final: 30
});
```

## 📊 Personalizar Exportación CSV

Edita `web/src/components/teacher/ExportCSV.jsx` para:
- Cambiar columnas exportadas
- Agregar cálculos personalizados
- Modificar formato de datos

## 🔐 Configurar Seguridad

Edita `api/.env`:

```env
# Rate limiting
RATE_LIMIT_MAX=100            # Máximo de requests
RATE_LIMIT_TIMEWINDOW=60000   # Ventana de tiempo (ms)

# CORS
ALLOWED_ORIGINS=http://localhost:5173,https://tu-dominio.com
```

## 🗄️ Modificar Base de Datos

Para agregar campos a la base de datos:

1. Crea una nueva migración en `api/src/migrations/`
2. Ejecuta: `npm run migrate`

Ejemplo `002_add_custom_field.sql`:
```sql
ALTER TABLE teams ADD COLUMN custom_field TEXT;
```

## 📱 Hacer Responsive

Los componentes ya usan CSS con media queries. Ajusta breakpoints en los styled-components:

```javascript
@media (max-width: 768px) {
  // Estilos móvil
}
```

## 🧪 Testing

Después de personalizar, corre los tests:

```bash
# Backend
cd api && npm test

# Frontend  
cd web && npm test
```

Crea tests para tus validaciones personalizadas en:
- `api/src/tests/validators.test.js`
- `web/src/tests/`

## 📝 Checklist de Personalización

- [ ] Plantillas de misiones actualizadas
- [ ] Valores específicos definidos
- [ ] Validadores personalizados implementados
- [ ] Campos de respuesta ajustados
- [ ] Interfaz personalizada (colores, logo, textos)
- [ ] Sistema de puntos configurado
- [ ] Tiempos por defecto ajustados
- [ ] Tests actualizados
- [ ] Variables de entorno configuradas
- [ ] Documentación actualizada

## 🆘 Problemas Comunes

### Las validaciones no funcionan
- Verifica que los nombres de campos coincidan entre frontend y backend
- Revisa la consola del navegador y los logs del servidor

### Los placeholders no se reemplazan
- Asegúrate de usar la sintaxis `{campo}` exactamente
- Verifica que el campo exista en `equationSets`

### Errores de conexión
- Revisa que las URLs en `.env` sean correctas
- Verifica CORS en `api/.env`

## 📚 Recursos Adicionales

- [API Documentation](./API.md)
- [Development Guide](./DEVELOPMENT.md)
- [Fastify Docs](https://www.fastify.io/)
- [React Docs](https://react.dev/)
- [Socket.IO Docs](https://socket.io/)
