00 / Divididos 

Sitio web documental dedicado a la trayectoria artística, territorial y discursiva de la banda de rock argentina Divididos. El proyecto propone una experiencia de lectura pausada y contemplativa que recorre desde los primeros ensayos en el sótano de El Palomar tras la disolución de Sumo hasta su presente en Parque Leloir, poniendo en valor el sonido analógico, el ritual del vivo y su discografía.

- **Estudiante** Violeta Vallarino
- **Materia** Informática General (Cátedra Drelichman, Paleo, Nadel, Morales)
- **Carrera y Universidad** Artes Multimediales — Universidad Nacional de las Artes (UNA), 2026
- **Sitio publicado** []https://violevallarino.github.io/tpFINAL_informatica/


---

 Arquitectura del proyecto

El sitio está estructurado en nueve páginas HTML organizadas entre la raíz y dos subcarpetas temáticas (`historia/` y `obra/`), con hojas de estilo y scripts modularizados por contexto.

- `index.html` — Portada editorial con presentación conceptual, ejes del recorrido e índice general.
- `historia/index.html` — **001 Origen y Sumo** (el quiebre de 1987 y los inicios en El Palomar).
- `historia/transformacion.html` — **002 La transformación** (la etapa de madurez compositiva y el cambio vital de Diego Arnedo).
- `historia/vivo.html` — **003 El vivo y Flores** (el ritual del recital, las 185 funciones en El Teatro Flores y archivo fotográfico).
- `obra/index.html` — **004 Trayectoria discográfica** (explorador interactivo de álbumes y muestras sonoras).
- `obra/ultimo.html` — **005 Último disco** (análisis monotemático del álbum homónimo lanzado en noviembre de 2025).
- `reflexion.html` — **(03) Reflexión** (lectura generacional acompañada por archivo fotográfico analógico).
- `participa.html` — **(04) Participá** (formulario de contacto comunitario con validación y envío asíncrono).
- `setlist.html` — **(05) Lista de temas** (armado de repertorio personalizado y descarga de afiche en JPG).
- `creditos.html` — **(06) Créditos** (colofón editorial con datos formales, fuentes y tecnologías).

---

Tecnologías y herramientas

- **Estructura y estilos** HTML5 semántico, CSS3 externo con enfoque mobile-first y framework **Bootstrap 5.3.3** personalizado sin estilos en línea.
- **Animación y desplazamiento** **GSAP 3.12.5** junto a **ScrollTrigger** para revelados progresivos y efectos de paralaje, combinado con **Lenis 1.1.18** para suavizar el desplazamiento vertical.
- **Galería interactiva** **Swiper 11** y **GLightbox 3.3.0** integrados en `historia/vivo.html` para el carrusel táctil y visor ampliado a pantalla completa.
- **Gráficos dinámicos** API nativa **HTML5 Canvas** para la generación y descarga de imágenes JPG en `setlist.html`.
- **Servicios externos y APIs** **iTunes Search API** (Apple) consumida mediante `fetch` con `async/await` en `obra/index.html`, y **FormSubmit** para el procesamiento asíncrono del formulario en `participa.html`.

---
Funcionalidades principales

1. **Galería de archivo en vivo** (`historia/vivo.html`) — Carrusel responsive y visor ampliado de seis registros fotográficos de recitales con navegación táctil y por teclado.
2. **Formulario de participación** (`participa.html`) — Validación de campos en tiempo real con mensajes accesibles y envío real por método POST sin recurrir a clientes locales de correo ni exponer credenciales.
3. **Armado de lista de temas** (`setlist.html`) — Experiencia interactiva sobre un catálogo de 32 canciones emblemáticas que permite ordenar un repertorio propio y exportarlo como afiche gráfico en formato JPG.
4. **Explorador discográfico** (`obra/index.html`) — Consulta asíncrona en formato JSON a la API pública de Apple con filtros por formato de estudio o en vivo, reproductor de adelantos de 30 segundos y respaldo local curado ante fallos de red.

---

Declaración resumida sobre el uso de Inteligencia Artificial

Durante el desarrollo se utilizaron **Gemini** y **Claude** como herramientas de asistencia para estructurar la planificación inicial, diagramar esquemas estructurales de grilla en baja fidelidad, depurar consultas asíncronas con `fetch`, resolver cálculos de coordenadas en Canvas y revisar la lista de verificación final. Todas las sugerencias fueron auditadas y adaptadas de forma fragmentada para evitar mezclas de contexto o alteraciones no deseadas en el código. La definición estética inspirada en Archivo 26, la selección y verificación de entrevistas históricas, la curaduría fotográfica, la redacción de los textos y la arquitectura final del repositorio corresponden íntegramente a la autora.

---

## Documentación y presentación

- **PDF de documentación y bitácora del proyecto** [](https://github.com/violevallarino/tpFINAL_informatica/blob/main/Documentación%20FINAL%20Vallarino%20Violeta.pdf)
- **Apoyo visual para la defensa oral** [](https://github.com/violevallarino/tpFINAL_informatica/blob/main/Presentacion_Defensa_Divididos_UNA2026.pdf)
