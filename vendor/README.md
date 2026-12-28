`rive.js` and `rive.wasm` are the unmodified web build of `@rive-app/canvas-lite` 2.61.0 (MIT licence, https://github.com/rive-app/rive-wasm). To update, replace both files together from the same npm release.

`../chest.riv` is the app's chest file with its 3.2 MB background noise image swapped for an empty one of the same size (1080×1920). The canvas-lite build does not need it, and the download drops from 3.7 MB to 0.4 MB.
