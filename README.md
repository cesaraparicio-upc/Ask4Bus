# Web de Ask4Bus

Sitio estático, sin instalación. Se abre con `index.html`. Presenta Ask4Bus como una idea: nada está construido ni probado, y los textos deben decirlo siempre.

## Publicar en GitHub Pages

GitHub admite 100 archivos por subida y la web tiene 106, así que se sube en dos tandas.

1. En tu repositorio, pulsa "Add file" y "Upload files".
2. Arrastra solo la carpeta `pages`, espera a que termine y pulsa "Commit changes".
3. Vuelve a "Add file" y "Upload files", arrastra todo lo demás y pulsa "Commit changes".
4. La primera vez: "Settings", "Pages", "Deploy from a branch", rama `main`, carpeta `/ (root)` y "Save".
5. En unos minutos, la dirección de la web aparece en esa misma página.

Las direcciones antiguas (`treball.html`, `about-us.html`, `software.html`, `contact.html`) llevan a la sección correspondiente.

## Añadir un documento

1. Copia el PDF en `documents/`.
2. Guarda una imagen `.webp` por página en `pages/` y una copia de 164 × 116 píxeles en `pages/small/`.
3. Abre `js/work.js`, copia un bloque, cambia los textos y guarda.

La fila de documentos, el índice y el lector se actualizan solos. Cambia también el «Eight documents» del título en `index.html`.

## Archivos

- `index.html`: textos de la página
- `documents/`: los ocho documentos rediseñados, en inglés
- `js/work.js`: lista de documentos
- `js/illustration.js`: mapa e ilustración de la idea. Son dibujos fijos, no calcula nada
- `js/site.js`: menú, fila de documentos, lector y formulario
- `DESIGN.md`: colores, tipografía y normas de diseño
- `404.html`: página para enlaces que no existen

## Fuentes de los datos (consultadas en diciembre de 2026)

- Plan de Movilidad del Distrito de Nou Barris, Ajuntament de Barcelona, 2019: conexión entre la parte alta y la baja (p. 25), dependencia del vehículo privado (p. 8), paradas con más de 60 servicios al día (p. 30).
- Ficha del barrio 2018, Ajuntament de Barcelona: turismes por 1.000 habitantes y densidad.
- Portal Barcelona Dades: renda disponible por persona 2023 (índice 56,6) y edad a 1 de enero de 2026.
- TMB: primeros resultados (abril de 2019) y condiciones actuales en Torre Baró Nord.
- 3CatInfo (mayo de 2025) y betevé (julio de 2025): esperas, protestas y vuelta de la línea 180.

## Créditos que deben seguir en la web

- Mapa: © OpenStreetMap contributors, ODbL.
- Tipografías: Newsreader y Hanken Grotesk, SIL Open Font License.
- `images/castle*.webp`: [Barcelona: Torre del Baró](https://commons.wikimedia.org/wiki/File:Barcelona_Torre_del_Bar%C3%B3.jpg), joan ggk, CC BY 2.0. Recortada y recoloreada.
- `images/neighbourhood*.webp`: [Torre Baró i Ciutat Meridiana](https://commons.wikimedia.org/wiki/File:Vista_de_Torre_Bar%C3%B3_-_Torre_Bar%C3%B3_i_Ciutat_Meridiana_-_P1310105.jpg), pere prlpz, CC BY-SA 3.0. Recortada y recoloreada, misma licencia.
- `images/hill*.webp`: [Turó de Montcada](https://commons.wikimedia.org/wiki/File:Vista_de_Torre_Bar%C3%B3_-_Tur%C3%B3_de_Montcada_-_20210801_192050.jpg), pere prlpz, CC BY-SA 3.0. Recortada y recoloreada, misma licencia.
- `images/hero*.webp` y `images/share.jpg`: foto de elMeuBus de la web original. Falta confirmar autor y permiso.
