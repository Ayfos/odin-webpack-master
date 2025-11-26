# 🚀 Plantilla Odin Master

Plantilla profesional completa para proyectos de The Odin Project con Webpack 5.

## ✨ Características

- ⚡ **Webpack 5** - Hot reload, code splitting, optimizaciones
- 🎨 **CSS Moderno** - Variables, utilidades, responsive design  
- 📱 **SPA Router** - Navegación de una sola página
- 🛠️ **Utilidades** - Helpers para dates, storage, validación
- 📦 **Assets** - Manejo automático de imágenes y fuentes
- 🔍 **SEO** - Meta tags, Open Graph, estructura semántica
- 📐 **ESLint** - Código limpio y consistente

## 🚀 Comenzar

```bash
# 1. Clonar plantilla
git clone [url] mi-proyecto
cd mi-proyecto

# 2. Instalar dependencias
npm install

# 3. Desarrollo
npm start

# 4. Producción
npm run build

## 📁 Estructura del Proyecto
src/
├── styles/ # Estilos organizados
│ ├── main.css # Variables y utilidades
│ ├── header.css # Navegación
│ └── footer.css # Pie de página
├── modules/ # Módulos de la aplicación
│ ├── home.js # Página principal
│ ├── about.js # Acerca de
│ ├── projects.js # Proyectos
│ └── contact.js # Contacto
├── utils/ # Utilidades reutilizables
│ └── helpers.js # Funciones helpers
├── assets/ # Recursos estáticos
├── index.html # Template base
└── index.js # Entrada principal


## 🎯 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Servidor desarrollo con hot reload |
| `npm run build` | Build optimizado para producción |
| `npm run dev` | Watch mode (sin servidor) |
| `npm run deploy` | Build listo para GitHub Pages |
| `npm run lint` | Revisar calidad de código |

## 💡 Uso Rápido para Odin Project

1. **Clona** esta plantilla para cada proyecto nuevo
2. **Ejecuta** `npm start` para desarrollar
3. **Personaliza** los módulos en `src/modules/`
4. **Modifica** colores en `src/styles/main.css`
5. **Agrega** tus imágenes en `src/assets/images/`

## 🐛 Solución de Problemas Comunes

### Error: "command not found"
- Ejecuta `npm install` primero

### Cambios no se reflejan
- Usa `npm start` (no `npm run dev`)
- Verifica que el servidor esté ejecutándose

### Build para producción
- Ejecuta `npm run build`
- Sube la carpeta `dist/` a GitHub Pages

---

**¡Feliz coding!** 🎉

*Perfecta para: Restaurant Page, Weather App, Todo List, y todos los proyectos de The Odin Project*