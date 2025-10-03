# GreenWear - Ropa Ecológica 100% Algodón

![GreenWear Logo](https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

## 🌱 Descripción del Proyecto

GreenWear es una página web moderna y completamente responsive para una marca de ropa ecológica que se especializa en prendas 100% algodón orgánico. La página está diseñada como una **Single Page Application (SPA)** con un diseño completamente nuevo, elementos gráficos de alto contraste y tipografía sans-serif.

## ✨ Características Principales

### 🎨 Diseño Moderno y Contrastante

- **Paleta de colores neón verde vibrante** con elementos gráficos de alto contraste
- **Tipografía sans-serif** (Inter y Space Grotesk) para máxima legibilidad
- **Elementos gráficos dinámicos** que generan contraste visual entre texto y fondo
- **Animaciones suaves** y efectos de hover interactivos

### 📱 Single Page Application (SPA)

- **Navegación fluida** entre secciones con scroll suave
- **Todas las funcionalidades** integradas en una sola página
- **Gestión de estados** para simular navegación entre páginas
- **Botón flotante "Volver arriba"** en la esquina superior derecha

### 🔍 Efecto de Lupa en Imágenes

- **Zoom interactivo** al pasar el cursor sobre imágenes de productos
- **Lente circular** que sigue el movimiento del mouse
- **Efecto visual atractivo** con colores neón
- **Funciona en todas las imágenes** de productos y colecciones

### 🛒 Carrito de Compras Avanzado

- **Persistencia local** con localStorage
- **Gestión de cantidades** y tallas
- **Cálculo automático** de totales
- **Interfaz intuitiva** con animaciones

### 🎯 Filtros y Búsqueda

- **Filtros por categoría** (hombres, mujeres, niños, bebés)
- **Filtros por talla** con selección múltiple
- **Rango de precios** con sliders interactivos
- **Ordenamiento** por relevancia, precio y novedad
- **Búsqueda en tiempo real**

### 🤖 Widget de Chatbot Integrado

- **Botón flotante de chat** integrado con Chatbase
- **Asistente virtual** para atención al cliente
- **Diseño consistente** con la marca GreenWear

## 🛠️ Tecnologías Utilizadas

### Frontend

- **HTML5** semántico y accesible
- **CSS3** con variables personalizadas y animaciones
- **JavaScript ES6+** modular y optimizado
- **PWA** (Progressive Web App) completa

### Características Técnicas

- **Responsive Design** mobile-first
- **Accesibilidad** (ARIA, navegación por teclado)
- **SEO optimizado** con meta tags y Schema.org
- **Performance** optimizado con lazy loading
- **Offline support** con Service Worker

## 📁 Estructura del Proyecto

```
GreenWear/
├── index.html              # Página principal (SPA)
├── css/
│   └── styles.css          # Estilos principales
├── js/
│   └── app.js             # JavaScript principal
├── data/
│   └── products.json      # Base de datos de productos
├── manifest.json          # PWA manifest
├── sw.js                  # Service Worker
└── README.md             # Documentación
```

## 🎨 Paleta de Colores

### Colores Principales

- **Verde Neón**: `#00ff88` - Color principal vibrante
- **Verde Claro**: `#33ff99` - Variación clara
- **Verde Oscuro**: `#00cc6a` - Variación oscura
- **Naranja Acento**: `#ff6b35` - Color de contraste
- **Oro Acento**: `#ffd700` - Acento dorado

### Colores Neutros

- **Blanco**: `#ffffff`
- **Negro**: `#000000`
- **Grises**: Escala completa para textos y fondos

## 🔤 Tipografía

### Fuentes Sans-Serif

- **Inter**: Fuente principal para textos
- **Space Grotesk**: Fuente secundaria para títulos
- **Fallbacks**: Sistema de fuentes del sistema

## 🚀 Funcionalidades Implementadas

### ✅ Navegación

- [x] Navegación suave entre secciones
- [x] Botón "Volver arriba" flotante
- [x] Navegación por teclado
- [x] Estados activos en menú

### ✅ Productos

- [x] Catálogo completo con filtros
- [x] Productos destacados
- [x] Efecto de lupa en imágenes
- [x] Modal de detalles de producto
- [x] Gestión de tallas y colores

### ✅ Carrito

- [x] Agregar/eliminar productos
- [x] Gestión de cantidades
- [x] Cálculo de totales
- [x] Persistencia local
- [x] Proceso de checkout simulado

### ✅ Formularios

- [x] Formulario de contacto
- [x] Validación de campos
- [x] Mensajes de confirmación
- [x] Manejo de errores

### ✅ PWA

- [x] Manifest.json configurado
- [x] Service Worker para offline
- [x] Instalación como app
- [x] Iconos adaptativos

### ✅ Accesibilidad

- [x] Navegación por teclado
- [x] Roles ARIA apropiados
- [x] Contraste optimizado
- [x] Focus visible

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1023px
- **Desktop**: > 1024px

### Características Responsive

- **Grid adaptativo** para productos
- **Navegación móvil** con menú hamburguesa
- **Imágenes responsivas** con lazy loading
- **Tipografía escalable**

## 🎯 SEO y Performance

### SEO

- **Meta tags** optimizados
- **Open Graph** para redes sociales
- **Schema.org** para datos estructurados
- **URLs semánticas** con anclas

### Performance

- **Lazy loading** de imágenes
- **Minificación** de recursos
- **Caching** con Service Worker
- **Optimización** de fuentes

## 🔧 Instalación y Uso

### Requisitos

- Navegador web moderno
- Servidor web local (opcional)

### Instalación

1. Clona o descarga el proyecto
2. Abre `index.html` en tu navegador
3. O usa un servidor local:
   ```bash
   python -m http.server 8000
   ```

### Uso

1. **Navegación**: Usa el menú para navegar entre secciones
2. **Productos**: Explora el catálogo con filtros
3. **Carrito**: Agrega productos y gestiona tu compra
4. **Contacto**: Envía mensajes a través del formulario

## 🌟 Características Especiales

### Efecto de Lupa

- **Hover interactivo** en imágenes de productos
- **Lente circular** que sigue el cursor
- **Zoom suave** con animaciones CSS
- **Colores neón** para el efecto visual

### Chatbot Integrado

- **Widget flotante** de Chatbase
- **Asistente virtual** 24/7
- **Integración seamless** con el diseño

### Animaciones

- **Transiciones suaves** en todos los elementos
- **Efectos de hover** dinámicos
- **Animaciones de entrada** para contenido
- **Feedback visual** en interacciones

## 📊 Datos de Productos

### Categorías

- **Hombres**: Camisetas, hoodies, chaquetas, pantalones
- **Mujeres**: Vestidos, blusas, faldas, pantalones
- **Niños**: Camisetas, pijamas
- **Bebés**: Bodies, conjuntos

### Certificaciones

- **GOTS**: Global Organic Textile Standard
- **OEKO-TEX**: Libre de sustancias nocivas
- **Comercio Justo**: Salarios y condiciones justas

## 🔒 Privacidad y Cookies

### Gestión de Cookies

- **Banner informativo** sobre cookies
- **Aceptación explícita** del usuario
- **Almacenamiento local** de preferencias

### Datos del Usuario

- **Carrito persistente** en localStorage
- **Sin recopilación** de datos personales
- **Formularios seguros** con validación

## 🚀 Futuras Mejoras

### Funcionalidades Planificadas

- [ ] Sistema de autenticación
- [ ] Wishlist de productos
- [ ] Comparador de productos
- [ ] Reviews y calificaciones
- [ ] Integración con pasarelas de pago

### Mejoras Técnicas

- [ ] Optimización de imágenes WebP
- [ ] Implementación de CDN
- [ ] Testing automatizado
- [ ] Monitoreo de performance

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

**GreenWear Team**

- Desarrollo Frontend
- Diseño UX/UI
- Marketing Digital

## 📞 Contacto

- **Email**: hola@greenwear.com
- **Teléfono**: +34 900 123 456
- **Dirección**: Calle Sostenible 123, Madrid

---

**GreenWear** - Ropa que cuida el planeta 🌱

_100% Algodón Orgánico | Producción Ética | Sostenibilidad_
