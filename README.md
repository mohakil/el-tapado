# El Tapado

Juego diario: adivina al futbolista retirado en cinco intentos y gana su carta.

- `index.html`: el juego entero.
- `jugadores.json`: un futbolista por línea. **El orden es el calendario**: añade los nuevos siempre al final.
  - `n` nombre, `c` país, `p` posición, `y` año de nacimiento, `d` dorsal de su último Mundial, `k` clubes que salen como pista, `x` otros clubes que también cuentan al comparar.
- `sw.js`: hace que funcione sin conexión. Si cambias una imagen, cambia también el nombre de versión de la primera línea.

## Datos

País, año y dorsal: The Fjelstul World Cup Database, © 2023 Joshua C. Fjelstul, Ph.D., https://www.github.com/jfjelstul/worldcup, licencia CC-BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/legalcode). Modificada: selección de jugadores, traducción y clubes añadidos. `jugadores.json` se comparte con esa misma licencia.

Clubes: Transfermarkt (vía salimt/football-datasets), Wikipedia y otras recopilaciones públicas.
