# ✅ Lista de Tareas - Personaliza tu Taller

Usa esta lista para asegurarte de personalizar todos los aspectos importantes de tu taller.

## 🎯 Configuración Inicial

- [ ] Clonar/copiar el proyecto a tu directorio
- [ ] Ejecutar `npm run install:all`
- [ ] Copiar `api/env.example` a `api/.env`
- [ ] Ejecutar `npm run migrate` desde la carpeta `api`
- [ ] Probar que todo funciona con `npm run dev`

## 📝 Personalizar Contenido de Misiones

### Archivo: `api/src/mission-configs.js`

- [ ] **Misión 1**: Editar nombre, descripción y pistas
- [ ] **Misión 2**: Editar nombre, descripción y pistas
- [ ] **Misión 3**: Editar nombre, descripción y pistas
- [ ] **Valores básicos**: Definir valores para conjunto 'basic'
- [ ] **Valores intermedios**: (Opcional) Definir conjunto 'intermediate'
- [ ] **Valores avanzados**: (Opcional) Definir conjunto 'advanced'
- [ ] **Fase Final**: Configurar problema y pistas de la fase final

## 🔍 Personalizar Validaciones

### Archivo: `api/src/validators.js`

- [ ] **validateMission1**: Implementar lógica de validación para Misión 1
- [ ] **validateMission2**: Implementar lógica de validación para Misión 2
- [ ] **validateMission3**: Implementar lógica de validación para Misión 3
- [ ] **validateFinalPhase**: Implementar lógica para fase final
- [ ] Probar validaciones con diferentes respuestas

## 🎨 Personalizar Interfaz

### Marca e Identidad

- [ ] Reemplazar logo en `web/src/components/common/Logo.jsx`
- [ ] Actualizar logo de institución en `UniversityLogo.jsx`
- [ ] Cambiar colores principales en componentes styled
- [ ] Actualizar favicon en `web/index.html`

### Textos e Instrucciones

- [ ] Editar instrucciones en `HelpSection.jsx`
- [ ] Personalizar mensajes en `TeamView.jsx`
- [ ] Ajustar textos en `TeacherView.jsx`
- [ ] Revisar mensajes de notificaciones

### Campos de Respuesta (si necesitas más/menos campos)

- [ ] Ajustar campos en `MissionBox.jsx`
- [ ] Actualizar estado de respuestas
- [ ] Sincronizar con validaciones del backend

## ⚙️ Configuración del Sistema

### Puntuación

Archivo: `api/src/index.js`

- [ ] Ajustar `MAX_POINTS_PER_MISSION`
- [ ] Configurar `HINT_PENALTY_PERCENT`
- [ ] Definir `HINT_MAX_PENALTY`

### Tiempos

Archivo: `web/src/components/teacher/TimerConfig.jsx`

- [ ] Configurar tiempo por defecto para Misión 1
- [ ] Configurar tiempo por defecto para Misión 2
- [ ] Configurar tiempo por defecto para Misión 3
- [ ] Configurar tiempo por defecto para Fase Final

### Variables de Entorno

Archivo: `api/.env`

- [ ] Configurar `PORT` (si es diferente a 3000)
- [ ] Configurar `ALLOWED_ORIGINS` (agregar tus dominios)
- [ ] Ajustar `RATE_LIMIT_MAX` según necesidad
- [ ] Revisar configuración de CORS

## 🧪 Testing

- [ ] Crear tests para tus validaciones personalizadas
- [ ] Ejecutar `npm test` en backend
- [ ] Ejecutar `npm test` en frontend
- [ ] Probar con datos de ejemplo

## 📚 Documentación

- [ ] Actualizar README.md con nombre de tu proyecto
- [ ] Documentar tus validaciones específicas
- [ ] Agregar ejemplos de problemas/respuestas
- [ ] Crear guía para estudiantes (opcional)

## 🔒 Seguridad y Deploy

- [ ] Revisar configuración de CORS
- [ ] Configurar rate limiting apropiado
- [ ] Actualizar `render.yaml` con tu configuración
- [ ] Probar en ambiente de producción

## 🎮 Pruebas Funcionales

- [ ] Probar creación de sesión
- [ ] Probar unión de múltiples equipos
- [ ] Probar todas las misiones de principio a fin
- [ ] Probar sistema de pistas
- [ ] Probar temporizadores
- [ ] Probar tablero de puntuación
- [ ] Probar fase final
- [ ] Probar exportación CSV
- [ ] Probar en diferentes navegadores
- [ ] Probar en dispositivos móviles

## 📦 Antes de Lanzar

- [ ] Hacer backup de la base de datos vacía
- [ ] Documentar flujo del taller para el profesor
- [ ] Preparar instrucciones para estudiantes
- [ ] Probar con un grupo pequeño primero
- [ ] Tener plan B si hay problemas técnicos

## 💡 Mejoras Opcionales

- [ ] Agregar más niveles de dificultad
- [ ] Implementar sistema de rankings históricos
- [ ] Agregar gráficas de progreso
- [ ] Implementar chat entre equipos
- [ ] Agregar sonidos/animaciones
- [ ] Implementar modo práctica individual
- [ ] Agregar estadísticas avanzadas
- [ ] Implementar sistema de insignias/logros

---

## 📋 Checklist Rápido para Talleres

**Antes del taller:**
- [ ] Servidor corriendo y accesible
- [ ] URLs configuradas correctamente
- [ ] Probado con datos de ejemplo
- [ ] Instrucciones impresas/proyectadas

**Durante el taller:**
- [ ] Crear sesión y compartir código
- [ ] Verificar que todos los equipos se unieron
- [ ] Configurar tiempos apropiados
- [ ] Iniciar cuando todos estén listos
- [ ] Monitorear progreso en tiempo real

**Después del taller:**
- [ ] Exportar resultados CSV
- [ ] Hacer backup de la base de datos
- [ ] Recopilar feedback de estudiantes
- [ ] Documentar mejoras para próxima vez

---

💡 **Tip**: No necesitas completar todo de una vez. Empieza por las secciones marcadas como esenciales y ve mejorando iterativamente.
