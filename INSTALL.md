# 🚀 Guía de Instalación

## Paso 1: Clonar el repositorio

```bash
git clone https://github.com/tuusername/cv.git
cd cv
```

## Paso 2: Abrir localmente

**Opción A: Directamente**
- Haz doble clic en `index.html` 
- O arrastra `index.html` a tu navegador

**Opción B: Con servidor local (recomendado)**

### Python 3
```bash
python -m http.server 8000
# Luego abre: http://localhost:8000
```

### Python 2
```bash
python -m SimpleHTTPServer 8000
```

### Node.js (http-server)
```bash
npm install -g http-server
http-server
```

## Paso 3: Desplegar en GitHub Pages

### 1. Crea/reutiliza un repositorio
```bash
git init
git add .
git commit -m "Initial commit: CV website"
```

### 2. Sube a GitHub
```bash
git remote add origin https://github.com/tuusername/cv.git
git branch -M main
git push -u origin main
```

### 3. Activa GitHub Pages
1. Ve a **Settings** → **Pages**
2. Selecciona Branch: `main` y folder: `/ (root)`
3. Haz clic en **Save**

Tu CV estará disponible en:
```
https://tuusername.github.io/cv
```

## Estructura de archivos

```
cv/
├── index.html          # HTML (estructura)
├── css/
│   └── styles.css      # CSS (diseño)
├── js/
│   └── script.js       # JavaScript (interactividad)
├── README.md           # Documentación
├── INSTALL.md          # Este archivo
└── .gitignore          # Archivos a ignorar
```

## Personalización

### Cambiar datos en index.html

**Tu nombre:**
```html
<h1>Tu Nombre Aquí</h1>
<p class="subtitle">Tu Profesión</p>
```

**Email:**
```html
<a href="mailto:tuemail@gmail.com" class="contact-link">
    <span>✉️ Email</span>
</a>
```

**GitHub:**
```html
<a href="https://github.com/tuusername" class="contact-link">
    <span>📱 GitHub</span>
</a>
```

### Cambiar colores en css/styles.css

```css
:root {
    --primary: #8b5cf6;      /* Color principal (púrpura) */
    --secondary: #ec4899;    /* Color secundario (rosa) */
    --accent: #06b6d4;       /* Color acentuado (cian) */
}
```

### Agregar más secciones

Copia este template en `index.html`:

```html
<section class="section">
    <div class="section-title">
        <div class="section-icon">🎯</div>
        Tu Título
    </div>
    <div class="card">
        <div class="card-title">Título</div>
        <div class="card-subtitle">Subtítulo</div>
        <div class="card-date">Fecha</div>
        <p class="card-description">Descripción</p>
        <div class="tags">
            <span class="tag">Tag 1</span>
            <span class="tag">Tag 2</span>
        </div>
    </div>
</section>
```

## Troubleshooting

### Los estilos no se cargan
- Asegúrate que la estructura de carpetas sea correcta:
  ```
  cv/
  ├── index.html
  ├── css/styles.css
  ├── js/script.js
  ```
- Limpia el caché del navegador (Ctrl+Shift+Delete)

### Las animaciones no funcionan
- Asegúrate de usar un navegador moderno (Chrome, Firefox, Safari, Edge)
- Los scripts deben estar habilitados

### GitHub Pages no actualiza
- Espera 1-2 minutos después de hacer push
- Verifica el estado en Settings → Pages

## 📱 Responsive

Funciona perfectamente en:
- 📱 Móviles (320px+)
- 📲 Tablets (768px+)
- 🖥️ Desktops (1024px+)

Prueba en DevTools: `F12` → `Ctrl+Shift+M`

## ⚡ Performance

- **Sin dependencias externas** - Cero librerías
- **Carga rápida** - Archivos pequeños y optimizados
- **Mobile-first** - Diseño responsivo
- **Animaciones suaves** - CSS3 y Vanilla JS

## 🔗 Recursos útiles

- [GitHub Pages](https://pages.github.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Color Picker](https://htmlcolorcodes.com/)
- [Emojis](https://emojipedia.org/)

## 💡 Tips

1. **Actualiza regularmente**: Mantén tu CV al día con nuevos proyectos
2. **Personaliza**: Cambia colores, emojis y contenido a tu gusto
3. **Sé conciso**: Las secciones cortas y claras funcionan mejor
4. **Testing**: Revisa en móvil y desktop antes de publicar
5. **Backup local**: Mantén una copia en tu computadora

## ❓ Preguntas frecuentes

**¿Necesito pagar algo?**
No, GitHub Pages es 100% gratuito.

**¿Puedo usar mi propio dominio?**
Sí, en Settings → Pages → Custom domain

**¿Puedo cambiar el tema?**
Completamente, modifica los colores en `css/styles.css`

**¿Cómo agrego un blog?**
Puedes crear una nueva sección o usar Jekyll (ver docs de GitHub Pages)

---

¡Listo! Tu CV está en línea. 🎉
