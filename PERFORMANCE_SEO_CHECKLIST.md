# <!--

# CALIXPRESS - OPTIMIZACIONES DE PERFORMANCE

-->

## ✅ YA IMPLEMENTADO EN index.html:

1. **Lazy Loading de Imágenes**

   ```html
   <img src="..." loading="lazy" />
   ```

   - Las imágenes de testimonios cargan solo cuando están cerca del viewport
   - Reduce carga inicial en un ~40%

2. **CSS Externo (después de HTML)**
   - 3 archivos CSS separados cargados en <head> (cacheados)
   - main.css: 8KB
   - components.css: 6KB
   - responsive.css: 5KB
     Total: ~19KB (comprimido ~5KB con gzip)

3. **JavaScript Minimalista**
   - main.js: ~12KB (lógica principal)
   - whatsapp.js: ~1KB (integración)
   - Scripts al final del body (no bloquean render)
     Total: ~13KB (comprimido ~3KB)

4. **Schema JSON-LD Inline**
   - Mejora SEO sin cargas externas
   - Google lo lee directamente del HTML

5. **Sin animaciones innecesarias**
   - Solo float y fade en elementos críticos
   - Remove: animación de background en header (usar background plano)

---

## 🔧 RECOMENDACIONES PARA MEJORAR AÚN MÁS:

### 1. IMÁGENES (Máximo impacto en velocidad)

**Actual:** URLs de imgur
**Problema:** Depende de servidor externo, carga lenta

**Solución Recomendada:**

- Descargar imágenes a `/assets/img/testimonials/`
- Convertir a WebP (.webp) - 30% más pequeño que JPEG
- Crear versiones responsive (pequeña, mediana, grande)

Ejemplo:

```html
<picture>
  <source
    srcset="
      img/testimonials/rosa-300w.webp 300w,
      img/testimonials/rosa-600w.webp 600w
    "
    type="image/webp"
  />
  <source
    srcset="
      img/testimonials/rosa-300w.jpg 300w,
      img/testimonials/rosa-600w.jpg 600w
    "
    type="image/jpeg"
  />
  <img
    src="img/testimonials/rosa-600w.jpg"
    alt="Rosa García"
    class="testimonial-image"
    loading="lazy"
  />
</picture>
```

### 2. MINIFICACIÓN (10-15% de mejora)

Instalar antes de subir a GitHub:

- `npm install -g csso-cli uglify-js`

Ejecutar:

```bash
csso assets/css/main.css -o assets/css/main.min.css
uglifyjs assets/js/main.js -o assets/js/main.min.js
```

Luego en index.html:

```html
<link rel="stylesheet" href="assets/css/main.min.css" />
<script src="assets/js/main.min.js"></script>
```

### 3. ESTRATEGIA DE CACHÉ

Agregar a `.htaccess` (si usas hosting con Apache):

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

Para GitHub Pages: Automático (GitHub sirve archivos con caché HTTP)

### 4. PRECONNECT A URLS EXTERNAS

Si usas URLs de imgur o Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://i.imgur.com" />
```

### 5. CRÍTICO: Eliminar DIVs Innecesarios

En el código actual hay algunas divs decorativas. Cambiar:

```html
<!-- MALO: Para estética -->
<div style="...decoración..."></div>

<!-- BUENO: CSS class reutilizable -->
<div class="decoration-element"></div>
```

---

## 📊 MÉTRICAS ESPERADAS (Google PageSpeed Insights):

**Actual (estimado):** 65/100
**Después de optimizaciones:** 85/100+

- Core Web Vitals: Pasar todos
- FirstContentfulPaint (FCP): < 2s
- LargestContentfulPaint (LCP): < 2.5s
- CumulativeLayoutShift (CLS): < 0.1

---

## 🚀 CHECKLIST FINAL ANTES DE PUBLICAR:

- [ ] Cambiar URLs de imgur a imágenes locales (.webp)
- [ ] Minificar CSS y JS
- [ ] Agregar preconnect si hay CDN
- [ ] Probar en PageSpeed Insights
- [ ] Revisar Lighthouse (DevTools Chrome)
- [ ] Validar HTML con: https://validator.w3.org/
- [ ] Probar links de WhatsApp en móvil
- [ ] Probar formulario multipasos
- [ ] Revisar SEO en Google Search Console

---

## 📡 PRÓXIMOS PASOS (DESPUÉS DE LANZAR):

1. **Enviar sitemap a Google Search Console**
   - https://search.google.com/search-console
2. **Agregar Dirección de Negocio a Google My Business**
   - https://business.google.com/
3. **Monitorear Analytics con Google Analytics 4**
   - https://analytics.google.com/
4. **Crear botón "Escribir Reseña" en footer**
   - Link directo a reseña en Google

5. **Continuar rellenando sitio con contenido relevante**
