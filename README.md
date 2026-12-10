# @astrojs/preact useId collision with Preact 11.3

Two `client:load` islands render `<p id={useId()} />`.

```sh
npm install
npm run build && npm run preview
```

| preact | SSR ids | hydrated ids (console) |
|--------|---------|------------------------|
| 11.3.0 | `P0-0`, `P0-0` | `P0-0`, `P0-0` |
| 11.2.0 | `P2-0`, `P3-0` | `P2-0`, `P3-0` |

Switch versions with `npm i preact@11.2.0`.
