# Fuentes Prototipo Portfolio V2 — Gemini

Paquete de archivos fuente preparados para incorporar exclusivamente en la rama **`portfolio-v2-gemini`** del repositorio `https://github.com/Parisluis/portfolio-luis-parisotto` (sin modificar `main`, `portfolio-preparacion` ni `portfolio-v2-chatgpt`, y manteniendo intacta la URL pública actual).

## Contenido del paquete

1. **`preview-gemini.html`** *(raíz del repo en rama `portfolio-v2-gemini`)*
   - Versión autocontenida (HTML + CSS + JS + GSAP + Three.js), equivalente directo a `preview-chatgpt.html`.
   - Pensada para previsualizar en vivo mediante `htmlpreview.github.io`:
     `https://htmlpreview.github.io/?https://github.com/Parisluis/portfolio-luis-parisotto/blob/portfolio-v2-gemini/preview-gemini.html`
   - Resuelve rutas automáticamente: usa rutas relativas puras (`assets/...` y `<proyecto>.html`) cuando corre en `parisluis.github.io` o `localhost`, y carga los recursos desde `raw.githubusercontent.com/.../portfolio-v2-gemini/` en vistas previas aisladas.

2. **`v2-gemini/`** *(versión modular separada, sin pisar `index.html`, `home.css` ni `home.js`)*
   - `v2-gemini/index.html`
   - `v2-gemini/v2-gemini.css`
   - `v2-gemini/v2-gemini.js`

## Recursos reutilizados del repositorio existente

- **Videos MP4 + posters:** `assets/24/barbie-campania.mp4` (`assets/24/barbie-poster.webp`), `assets/mr-johns/noche.mp4` (`assets/mr-johns/noche-poster.webp`), `assets/24/centro.mp4` (`assets/24/centro-0.webp`), `assets/qmb-inauguracion-teaser.mp4` (`assets/video-poster.jpg`).
- **Imágenes WebP destacadas y archivo:** `assets/24/espacio-01.webp`, `assets/24/abasto-1.webp`, `assets/24/caja-mundial.webp`, `assets/mr-johns/campaign-0-preview.webp`, `assets/artist-medrano/color.webp`, `assets/crazy-park/panorama.webp`, `assets/crazy-park/entrada.webp`, `assets/jumpark/mural.webp`, `assets/jumpark/propuesta-mural.webp`, `assets/dia.webp`, `assets/noche.webp`, `assets/carta.webp`, `assets/concilio/pagina-1.webp`, `assets/liverpool/ambiente.webp`, `assets/liverpool/renders-editorial-2024.webp`, `assets/cocineros/marca.webp`, `assets/cristo-b/cristo-b-puerto-qr-2025.webp`, `assets/metalar/portada-fundicion.webp`, `assets/vigamix/identidad.webp`, `assets/super-ya/identidad.webp`, `assets/terzo/producto-tinto.webp`, `assets/tgt/frente-nuevo.webp`, `assets/adan/placa-2.webp`, `assets/cpa/diapositiva-1.webp`, `assets/seo/favicon.svg`.
- **17 páginas HTML enlazadas:** `24-street.html`, `mr-johns.html`, `artist-medrano.html`, `crazy-park.html`, `jumpark.html`, `que-mila-bobo.html`, `concilio-sarralde.html`, `liverpool.html`, `cocineros-tucumanos.html`, `cristo-b.html`, `metalar.html`, `vigamix.html`, `super-ya.html`, `terzo.html`, `tgt.html`, `adan-reymundo.html`, `cpa.html`.

## Dependencias externas (CDN con versión fija)

- Google Fonts: `Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`
- GSAP `3.12.5` + ScrollTrigger `3.12.5` (cdnjs)
- Three.js `r128` (cdnjs — shader liviano con desactivación automática en móvil `< 980px` y en `prefers-reduced-motion: reduce`, más controles manuales `WebGL: ON/OFF` y `Motion: FULL/REDUCED`).
