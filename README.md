# Geovanny Wedding

Sitio de Geovanny Rivas, fotógrafo de bodas, parejas y quinceañeras en Nicaragua. Reúne su portafolio y 16 paquetes, con consultas por WhatsApp para cada servicio. Está construido con Next.js App Router, React, TypeScript, Tailwind CSS y Framer Motion.

## Inicio rápido

Usa Node.js 24.x o 26.x y npm. El proyecto está configurado en Vercel para compilar con Node.js 26.x.

```bash
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Para validar la compilación de producción, ejecuta:

```bash
npm run typecheck
npm run build
npm start
```

En desarrollo, Next.js actualiza el sitio cuando guardas cambios. Los archivos de desarrollo usan un prefijo propio para evitar reutilizar archivos de otros proyectos abiertos en localhost. Reinicia el servidor después de instalar o actualizar dependencias. La compilación de producción sirve la versión compilada sin actualizaciones automáticas al editar archivos.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Inicio con una selección de fotos y acceso a reservas |
| `/portafolio` | Galerías de [bodas](http://localhost:3000/portafolio/bodas), [parejas](http://localhost:3000/portafolio/parejas) y [quinceañeras](http://localhost:3000/portafolio/quince) |
| `/paquetes` | Catálogo de bodas, Pre XV y fiestas de XV años |
| `/paquetes/bodas`, `/paquetes/pre-xv`, `/paquetes/xv-anos` | Detalles de cada paquete y enlace de WhatsApp con un mensaje preparado |
| `/sobre-mi` | Presentación de Geovanny |
| `/instagram` | Publicaciones de Instagram que se cargan al abrirlas |
| `/no-disponible` | Pantalla para indicar que una sección está temporalmente indisponible |

Una dirección inexistente muestra un **404**. Las pantallas de recuperación ofrecen volver al inicio automáticamente después de ocho segundos, pausar la redirección o volver de inmediato. Ante un fallo inesperado también se puede reintentar. Las direcciones antiguas como `/investment` y `/portfolio` llevan a las páginas nuevas.

## Actualizar el contenido

- Paquetes, preguntas frecuentes y WhatsApp en [src/lib/services.ts](src/lib/services.ts).
- Colecciones, fotos e Instagram en [src/lib/photos.ts](src/lib/photos.ts).
- Presentación y contenido de las secciones en [src/components/site-sections.tsx](src/components/site-sections.tsx).

Las vistas previas se incluyen como [archivos AVIF](public/photos/) en varios tamaños. El navegador elige la versión adecuada y puede reutilizarla gracias a la caché. Las fotos ampliadas se cargan directamente desde Pixieset. Las publicaciones de Instagram se cargan al pulsarlas. Si cambias una referencia de fotografía, ejecuta `npm run photos:optimize` para generar sus versiones AVIF.

Los paquetes conservan los importes publicados en [el sitio original](https://geovannywedding.mypixieset.com/). Bodas usa US$ y los paquetes de XV muestran el símbolo $. Confirma la moneda y las tarifas con Geovanny antes de anunciar una nueva temporada.

## Publicar en Vercel

Importa este repositorio desde Vercel y selecciona **Next.js** como framework. Usa la raíz del repositorio y el comando de compilación `npm run build`. El sitio funciona sin variables de entorno.

La [CLI oficial de Vercel](https://vercel.com/docs/cli) se ejecuta bajo demanda desde la raíz del proyecto. Los comandos a continuación usan la versión 69.0.0 para comprobar la instalación, iniciar sesión y publicar una vista previa.

```bash
npm run vercel -- --version
npm run vercel -- login
npm run vercel -- deploy
```

Usa `npm run vercel -- deploy --prod` cuando quieras publicar la versión de producción. Si las galerías se migran a otro alojamiento, actualiza las referencias de las fotos ampliadas antes de apagar Pixieset.
