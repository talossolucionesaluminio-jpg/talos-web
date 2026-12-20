# TALOS
Web estática sin dependencias. Los archivos públicos están en dist.
Antes de publicar, define TITULAR, NIF y DOMICILIO en el entorno de compilación y ejecuta `node build.mjs`. Esto genera dist/legal.html. Los datos serán visibles en la web, pero se mantienen fuera del historial del repositorio.
Para probar localmente ejecuta `python3 -m http.server 8080 --directory dist`. Comprueba la galería, el enlace de selección, la corredera y la página legal.
Cloudflare Pages utiliza carga directa en el proyecto soluciones-talos. El despliegue es independiente de los commits. Publica el contenido de dist después de generar y revisar el aviso legal.
