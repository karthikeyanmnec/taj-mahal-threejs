# Taj Mahal in Three.js

Walk from the Great Gate in Agra along the reflecting pool, climb the marble staircase and step inside the main arch. Switch between daylight, golden hour and moonlight, or jump to one of nine viewpoints.

This is an approximate architectural model built with Three.js and procedural geometry. The main passage and a simplified tomb chamber are walkable. The mosque and jawab are exterior models.

## Run locally

Download `taj.cjs` or clone this repository. Open a terminal in the folder containing the file and run the following command with Node.js 18 or newer.

```sh
node taj.cjs
```

The first run needs an internet connection to download Three.js r160. The script embeds the library, scene and controls in `TajMahal.html` and opens the file in your default browser. You can then open that HTML file offline in a WebGL-capable browser. No npm install, build tool or server is required.

## Explore

From the opening view, step left or right onto a path beside the water. Walk toward the mausoleum and return to the centre after passing the end of the pool.

| Input | Action |
| --- | --- |
| W, A, S, D | Walk and sidestep |
| Drag or arrow keys | Look around |
| Double-click / Esc | Capture or release the mouse where supported |
| Shift | Move faster |
| 1–9 | Jump to a viewpoint |
| L | Cycle the lighting |
| R | Return to the reflecting pool |
| H | Hide or restore the controls |

On touchscreens, use the on-screen arrows to walk and drag to look.

## Check the walkthrough

Run the built-in checks in the browser console after the scene opens.

```js
window.taj.verifyWalk()
```

A successful run returns without a message. A failed assertion throws an error. The checks cover the nine starting positions, paths on both sides of the pool, the 36 steps, the main entrance, selected obstacles and the opening camera angle.

The framing test projects two points near the top of the dome and the bottom of its reflection. It checks whether both fall inside the vertical field of view. Visual inspection is still needed to assess shadows, water and occlusion.

## Edit the scene

The source is organised by function in `taj.cjs`. Rerun the command after editing to rebuild the HTML file.

| Function or variable | What it controls |
| --- | --- |
| `grounds`, `greatGate` | Garden paths, cypresses, plinth, stairs and gate |
| `mausoleum`, `arch`, `niche` | Recessed portals, facade details and chamber |
| `dome`, `pavilion`, `minaret` | Dome profiles, chhatris and towers |
| `redBuilding` | Mosque and jawab |
| `surface`, `lighting`, `modes` | Water, skies and light presets |
| `level`, `clear`, `advance` | Walkable heights, boundaries and movement |

Inspect `window.taj.world` in the browser console to find named groups. Call `window.taj.refresh()` after live geometry changes. Update the collision checks when moving obstacles.

## References

The design draws on descriptions of the [mausoleum](https://www.tajmahal.gov.in/the-taj-interiors.aspx), [exterior](https://www.tajmahal.gov.in/the-taj-exteriors.aspx) and [outlying buildings](https://www.tajmahal.gov.in/outlying-building.aspx). [Three.js](https://github.com/mrdoob/three.js/tree/r160) is distributed under the MIT license. The launcher embeds its license notice in the generated HTML.
