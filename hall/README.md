# Walk-in arcade hall

The 3D railway-arch arcade shown when you open the site. Source is in `src/`; `hall.js` is the built bundle the page loads.

Rebuild (needs three@0.182.0 and esbuild@0.24.0):

    npm i three@0.182.0 esbuild@0.24.0
    node build.mjs hall.js

URL switches: `?list` (old game grid), `?walkin` (force the hall), `?q=low|mid|high` (graphics tier), `?intro` (retro intro).
