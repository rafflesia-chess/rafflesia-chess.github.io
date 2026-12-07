# rafflesia-chess.github.io

The page to play against the chess engine [Rafflesia](https://github.com/rafflesia-chess/rafflesia), at [rafflesia-chess.github.io](https://rafflesia-chess.github.io/).

The page is in `page/`. `npm run site` joins it with `rafflesia.js`, `clock.js` and the logo from the engine's folder (`../rafflesia` unless another is given), and chess.js into `site/`. The pages workflow builds it with the latest release of the engine and publishes it on every push. After a release of the engine, run the workflow again by hand.

The page checks the rules with [chess.js](https://github.com/jhlywa/chess.js) and uses the fonts of mcanzi.de, Charis, Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono, kept in `page/fonts/` with their licences in `page/licences/`. It is under the MIT licence, like the engine.
