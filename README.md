# Royale Decks
Proyecto escolar de React, React Router, Vite y Tailwind. Constructor de mazos de hasta ocho cartas, catálogo de 24 cartas, detalles y filtros. No afiliado a Supercell.

## Ejecutar
Instala Node.js compatible con Vite 8 (22.12+ o 20.19+). Abre esta carpeta en VS Code y ejecuta `npm install`, `npm run dev`. Si hay errores con dependencias nativas, borra node_modules y package-lock.json y repite npm install. `npm run build` genera dist; `npm test` ejecuta pruebas de la API con respuestas simuladas.

## Fuente de datos
https://royaleapi.github.io/cr-api-data/json/cards.json (catálogo público, sin token). Se relaciona con las 24 cartas del proyecto mediante la clave de cada imagen. Los nombres en español y funciones son locales. Si la consulta falla se indica el modo local de respaldo y se puede reintentar. Los mazos son ejemplos, no rankings actuales. Las imágenes remotas tienen un marcador de respaldo si no cargan.

## Rutas
- `/`: constructor y catálogo.
- `/carta/1`: ficha individual.
- `/equipo`: propósito y equipo (completar miembros en src/pages/Pages.jsx).
- `*`: 404 personalizada.

## Vercel
Sube el código a GitHub (sin node_modules ni dist). Importa el repositorio en Vercel, selecciona Vite, directorio raíz del proyecto, `npm run build`, salida `dist`. No se requieren variables de entorno. Verifica las rutas directas, el aviso de fuente y las imágenes. El archivo vercel.json incluye la reescritura SPA. Publica el comercial y agrega enlaces al documento.
