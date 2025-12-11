# 🚀 Inicio Rápido - Misión Template

## 📋 Requisitos Previos

- **Node.js** 18 o superior ([Descargar](https://nodejs.org/))
- **npm** (viene con Node.js)
- **Git** (opcional, para clonar)

## ⚡ Instalación en 5 Pasos

### 1. Obtener el Proyecto

```bash
# Opción A: Si tienes el código
cd mision-template

# Opción B: Si está en un repositorio
git clone [URL_DEL_REPO]
cd mision-template
```

### 2. Instalar Dependencias

```bash
npm run install:all
```

Esto instalará las dependencias tanto del backend como del frontend.

### 3. Configurar el Backend

```bash
cd api
cp env.example .env
```

Edita el archivo `.env` si necesitas cambiar puertos u otras configuraciones.

### 4. Inicializar la Base de Datos

```bash
npm run migrate
```

Esto creará la base de datos SQLite con todas las tablas necesarias.

### 5. Iniciar el Servidor

```bash
# Desde la raíz del proyecto
cd ..
npm run dev
```

¡Listo! El proyecto estará corriendo en:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

## 🎮 Probar la Aplicación

### Como Profesor

1. Abre http://localhost:5173
2. Haz clic en "Crear Nueva Sesión"
3. Ingresa tu nombre
4. Elige un conjunto de misiones (básico, intermedio, avanzado)
5. Se generará un código de sesión (ej: ABC123)
6. Configura los tiempos para cada misión
7. Espera a que los equipos se unan

### Como Equipo

1. Abre http://localhost:5173 en otra ventana/navegador
2. Haz clic en "Unirse a Sesión"
3. Ingresa el código de sesión
4. Ingresa el nombre de tu equipo
5. Espera a que el profesor inicie la sesión

### Iniciar el Taller

1. Desde la vista del profesor, haz clic en "Iniciar Taller"
2. Los equipos verán la primera misión activada
3. Los equipos pueden pedir pistas (con penalización)
4. Al completar una misión, se desbloquea la siguiente

## 🛠️ Comandos Útiles

```bash
# Desarrollo (ambos servidores)
npm run dev

# Solo backend
cd api && npm run dev

# Solo frontend
cd web && npm run dev

# Tests
cd api && npm test        # Backend
cd web && npm test        # Frontend

# Build para producción
npm run build

# Iniciar en producción
npm start
```

## 🐳 Usando Docker (Alternativa)

Si prefieres usar Docker:

```bash
# Construir e iniciar
docker-compose up --build

# Detener
docker-compose down
```

La aplicación estará disponible en http://localhost:3000

## 📝 Próximos Pasos

Ahora que tienes el proyecto funcionando:

1. **Personaliza las Misiones**: Edita `api/src/mission-configs.js`
2. **Personaliza las Validaciones**: Edita `api/src/validators.js`
3. **Ajusta la Interfaz**: Edita componentes en `web/src/components/`

📖 Lee la [Guía de Personalización](./CUSTOMIZATION.md) completa.

## 🆘 Solución de Problemas

### Puerto en Uso

Si el puerto 3000 o 5173 está ocupado:

**Backend** - Edita `api/.env`:
```env
PORT=3001  # Cambiar puerto
```

**Frontend** - Edita `web/vite.config.js`:
```javascript
server: {
  port: 5174  // Cambiar puerto
}
```

### Error al Instalar Dependencias

```bash
# Limpiar caché de npm
npm cache clean --force

# Instalar de nuevo
npm run install:all
```

### Base de Datos No Se Crea

```bash
# Verificar que estás en la carpeta api
cd api

# Ejecutar migración manualmente
npm run migrate

# Verificar que se creó
ls -la data/
```

### Frontend No Conecta con Backend

1. Verifica que el backend esté corriendo (http://localhost:3000)
2. Revisa la configuración de CORS en `api/.env`:
   ```env
   ALLOWED_ORIGINS=http://localhost:5173
   ```
3. Verifica la URL del backend en `web/src/state/store.js`

### Errores de Websocket

Asegúrate de que:
- El backend está corriendo
- No hay bloqueadores de websockets (antivirus, firewall)
- La configuración CORS incluye tu origen

## 💡 Tips

- **Hot Reload**: Ambos servidores se recargan automáticamente al editar archivos
- **Múltiples Equipos**: Abre múltiples ventanas/navegadores en modo incógnito
- **Reset de Sesión**: Reinicia el backend para limpiar todas las sesiones
- **Inspeccionar Estado**: Usa las DevTools de React en el navegador

## 📚 Más Información

- [README Principal](../README.md)
- [Guía de Personalización](./CUSTOMIZATION.md)
- [Documentación API](./API.md)
- [Guía de Desarrollo](./DEVELOPMENT.md)

## 🎓 ¿Listo para Crear tu Taller?

Ahora que todo funciona, personaliza el contenido según tu materia:
- Matemáticas → Ecuaciones, geometría, cálculo
- Física → Problemas de cinemática, dinámica
- Química → Fórmulas, reacciones, estequiometría
- Programación → Algoritmos, debugging, lógica
- ¡O cualquier otra disciplina!

¡Buena suerte con tu taller! 🚀
