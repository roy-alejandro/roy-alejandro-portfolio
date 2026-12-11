PORTAFOLIO PROFESIONAL — ROY ALEJANDRO CUENTAS QUIÑONES

ESTRUCTURA
- index.html: contenido de la página.
- css/styles.css: estilos, paleta, diseño adaptable y retrato circular.
- js/main.js: menú y tarjetas de experiencia desplegables.
- assets/images/: imágenes utilizadas por la página.

FOTOGRAFÍAS QUE DEBES AÑADIR
1) assets/images/retrato-roy.jpg
   Tu fotografía profesional. El marco ya es circular y recorta la imagen automáticamente.
   Recomendación: fotografía cuadrada, rostro centrado y buena resolución.

2) assets/images/hero-cusco.jpg
   Imagen panorámica de fondo para el encabezado.

3) Turismo:
   assets/images/turismo/machu-picchu.jpg
   assets/images/turismo/cusco-centro-historico.jpg
   assets/images/turismo/paisaje-turistico.jpg

4) Ingeniería:
   assets/images/ingenieria/obra-civil-01.jpg
   assets/images/ingenieria/obra-civil-02.jpg
   assets/images/ingenieria/planos-tecnicos.jpg
   assets/images/ingenieria/edificacion.jpg

CÓMO PERSONALIZAR
- Sustituye cada imagen por tu fotografía y conserva exactamente el nombre del archivo.
- Si cambias nombres o extensiones, actualiza las rutas en index.html y/o css/styles.css.
- Edita textos en index.html.
- Modifica colores, tamaños y diseño en css/styles.css.
- Modifica interacciones en js/main.js.

CÓMO PROBAR Y PUBLICAR
- Mantén juntos index.html, css/, js/ y assets/.
- Abre index.html en un navegador para revisar localmente.
- Para GitHub Pages, sube todo el contenido de esta carpeta al repositorio y configura Pages
  para publicar desde la rama y carpeta donde se encuentra index.html.

NOTA
Las carpetas de imágenes se entregan con archivos .gitkeep para conservar su estructura.
Añade tus fotografías reales antes de publicar la versión definitiva.

IDIOMAS
-------
La página inicia en español. Utiliza el botón EN del menú superior para cambiar a inglés.
Cuando la página está en inglés, el botón muestra ES para regresar al español.
Los textos traducibles se mantienen en el diccionario translations dentro de js/main.js.
Si agregas nuevos textos, añade su traducción en ese diccionario para que también cambien.

ACTUALIZACIONES DE PERFIL Y CONTACTO
-----------------------------------
- La frase personal “Se hace camino al andar...” aparece en el encabezado.
- La sección de contacto usa una cuadrícula simétrica de dos columnas e iconos con
  colores reconocibles: Gmail, teléfono, WhatsApp y LinkedIn.
- Correo: abre la aplicación de correo configurada en el dispositivo mediante mailto.
- Llamar: utiliza el enlace tel: para iniciar una llamada desde dispositivos compatibles.
- WhatsApp: abre una conversación directa con el número configurado (+51 985 357 456).

CONFIGURAR TU LINKEDIN PERSONAL
-------------------------------
Abre js/main.js y busca:
const LINKEDIN_PROFILE_URL = "";

Pega dentro de las comillas la URL completa de tu perfil público. Ejemplo:
const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/roy-alejandro-cuentas-qui%C3%B1ones-30572223a";

La opción de LinkedIn mostrará un aviso hasta que configures tu URL personal.

VENTANA DE CORREO
-----------------
Al pulsar el botón Correo aparece un pequeño cuadro con tu dirección y el botón
"Copiar correo". No abre automáticamente una aplicación de correo.
La dirección configurada es r.alejandro.cuentas@gmail.com.

AJUSTE DEL MARCO DEL RETRATO
---------------------------
El retrato utiliza ahora un contenedor cuadrado fijo con recorte circular real.
La fotografía se ajusta mediante object-fit: cover y object-position: center.
La etiqueta "Ingeniería + Turismo" está fuera del recorte circular para que no
deforme ni sea cortada por el marco. Sustituye assets/images/retrato-roy.jpg
manteniendo el mismo nombre.


AJUSTE DE LA ETIQUETA DEL RETRATO
---------------------------------
La etiqueta "Ingeniería + Turismo" ahora aparece en la primera línea y
"Dos campos, una trayectoria" en la segunda. El recuadro se centra
horizontalmente respecto al marco circular.

Para cambiar los textos, edita el bloque .tag dentro de index.html.
Para modificar posición, tamaño, separación o colores, edita el bloque
"ETIQUETA DEL RETRATO" al final de css/styles.css.
