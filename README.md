# Landing — Federico Paz

Pequeña landing minimalista para Federico Paz, abogado especializado en Sociedades Anónimas.

Archivos:
- `index.html` — HTML principal (Tailwind CDN + Google Fonts)
- `styles.css` — estilos adicionales mínimos
- `script.js` — interacción: menú, scroll suave, animaciones y envío a webhook

Instrucciones rápidas:
1. Abrir `index.html` en el navegador.
2. Reemplazar `data-webhook` en el formulario por la URL de su webhook.
3. Pegar el embed de Calendly dentro de `#calendly-embed` para integración directa.

Seguridad y despliegue recomendado:
- Configure cabeceras HTTP en el servidor (no se pueden forzar desde HTML). Recomendadas:
	- `Content-Security-Policy` (CSP) — ya hay una meta CSP de ejemplo en `index.html`, pero es preferible establecer CSP desde el servidor.
	- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (HTTPS obligatorio)
	- `X-Content-Type-Options: nosniff`
	- `X-Frame-Options: DENY` o `SAMEORIGIN` (según necesidad)
	- `Referrer-Policy: no-referrer-when-downgrade`

Mejoras de rendimiento incluidas:
- Lazy-loading de la imagen del retrato y dimensiones fijadas para evitar layout shift.
- Prefetch / preconnect a Google Fonts para carga más rápida.
- Código JS externo (`script.js`) para evitar inline JS.

Notas adicionales:
- Reemplace el `data-webhook` por su endpoint real. El formulario contiene un campo honeypot anti-bots.
- Si usa un servidor estático (Netlify, Vercel, S3 + CloudFront), configure las cabeceras de seguridad en la plataforma.
- Para producción, considere compilar Tailwind y servir un CSS mínimo en vez del CDN para mejor rendimiento.
