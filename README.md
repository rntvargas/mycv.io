# Mi CV - Renato Quispe Vargas

CV interactivo en HTML, CSS y JavaScript. Portafolio profesional con tema oscuro moderno y animaciones fluidas.

## 🌐 Demo

Accede al CV en vivo: [https://tuusername.github.io/cv](https://tuusername.github.io/cv)

## 📋 Características

- ✨ Diseño moderno con tema oscuro
- 🎨 Animaciones fluidas al scroll
- 📱 Totalmente responsivo (mobile, tablet, desktop)
- 🚀 Sin dependencias externas (vanilla HTML/CSS/JS)
- 🎯 Secciones: Sobre mí, Educación, Experiencia, Habilidades, Proyectos
- ⚡ Scroll animations con Intersection Observer

## 📁 Estructura

```
cv/
├── index.html          # Archivo principal
├── css/
│   └── styles.css      # Estilos (separado)
├── js/
│   └── script.js       # JavaScript (separado)
├── README.md           # Este archivo
└── .gitignore          # Archivos a ignorar
```

## 🚀 Uso

### Opción 1: Clonar y usar localmente
```bash
git clone https://github.com/tuusername/cv.git
cd cv
# Abre index.html en tu navegador
```

### Opción 2: Usar GitHub Pages
1. Fork o crea nuevo repo llamado `cv`
2. Sube los archivos a la rama `main`
3. Ve a Settings → Pages → Branch: main
4. Tu CV estará disponible en: `https://tuusername.github.io/cv`

## ✏️ Personalización

Edita estos datos en `index.html`:

```html
<!-- Tu nombre y subtitle -->
<h1>Tu Nombre</h1>
<p class="subtitle">Tu Profesión</p>

<!-- Contacto -->
<a href="https://github.com/tuusername" class="contact-link">
    <span>📱 GitHub</span>
</a>
```

## 🎨 Colores (Variables CSS)

Modifica en `css/styles.css`:

```css
:root {
    --primary: #8b5cf6;      /* Púrpura */
    --secondary: #ec4899;    /* Rosa */
    --dark-bg: #0f172a;      /* Fondo oscuro */
    --accent: #06b6d4;       /* Cian */
}
```

## 📱 Responsivo

Optimizado para:
- 📱 Mobile (320px+)
- 📲 Tablet (768px+)
- 🖥️ Desktop (1024px+)

## 🔧 Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsivo, animaciones, gradientes
- **JavaScript Vanilla** - Intersection Observer, scroll animations
- **Sin dependencias** - Cero librerías externas

## 📊 Secciones Incluidas

1. **Header** - Foto, nombre, info de contacto
2. **Sobre Mí** - Descripción profesional
3. **Educación** - Formación académica
4. **Experiencia** - Proyectos y trabajos destacados
5. **Habilidades** - Clasificadas por categoría
6. **Proyectos** - Grid de proyectos con tecnologías

## 🎯 Animaciones

- Fade-in al cargar (staggered)
- Slide-down del header
- Pulse en foto de perfil
- Reveal al scroll (Intersection Observer)
- Hover effects en cards y links
- Transform en scroll de navegación

## 📦 Archivos

| Archivo | Descripción |
|---------|-------------|
| `index.html` | Estructura HTML completa (todo integrado) |
| `css/styles.css` | Estilos CSS separados |
| `js/script.js` | JavaScript separado |
| `README.md` | Documentación |
| `.gitignore` | Archivos a ignorar en Git |

## 🔗 Enlaces Útiles

- [GitHub Pages](https://pages.github.com/)
- [HTML5](https://html.spec.whatwg.org/)
- [CSS3 Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 💡 Tips

- Abre DevTools (F12) para verificar responsividad
- Prueba en diferentes navegadores
- Los enlaces deben ir al inicio del repositorio (README)
- Mantén el CV actualizado regularmente

## 📄 Licencia

MIT - Libre para usar, modificar y distribuir.

## 👤 Autor

**Renato Quispe Vargas**
- 📍 Puno, Perú
- 📧 tu@email.com
- 🔗 GitHub: [@tuusername](https://github.com/tuusername)

---

⭐ Si te gusta, ¡dale una star! ⭐
