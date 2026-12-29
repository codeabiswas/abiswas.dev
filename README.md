# Andrei Biswas (codeabiswas) Portfolio Website

This is my personal/portfolio website, built with [Astro](https://astro.build). It pulls all the data from a [GitHub Gist](https://gist.github.com/codeabiswas/ac0204d535a5b7b515c7ddfd8be5671e).

Feel free to use this site as a template to build your own website by forking this repository. Make sure to create a GitHub Gist like above and link it to your own site by changing `GIST_URL` in `src/lib/profile.ts`!

## Development

You need Node 26.

```shell
npm install
npm run dev
```

The site runs locally at http://localhost:4321. Edit `src/pages/index.astro` to see it update instantaneously.

## Branches

Vercel builds the site on every push:

- `develop` goes to https://abiswas-dev.vercel.app, for trying things out
- `main` goes to https://www.abiswas.dev

## Other projects on this address

`vercel.json` serves two projects from their own repositories, which GitHub Pages hosts:

- `/habitual/` from [codeabiswas/habitual](https://github.com/codeabiswas/habitual)
- `/freedom-trail/` from [codeabiswas/freedom-trail](https://github.com/codeabiswas/freedom-trail)

Pushing to those repositories updates them here too, so keep GitHub Pages on for both. These paths work on Vercel, not in `npm run dev`.

## Project structure

- `public/`
  - Favicons
- `src/`
  - `assets/`
    - Downloadable objects. The gist links to the resume here, so keep its path the same.
  - `components/`
    - The header with the light/dark button, and the contact links
  - `icons/`
    - Icons from [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT License)
  - `layouts/`
    - The HTML around every page, including fonts and favicons
  - `lib/`
    - `profile.ts` loads the gist when the site is built. `refresh.ts` loads it again in the browser, so edits to the gist show up without a new build.
  - `pages/`
    - The pages user can navigate to in the site: `index.astro` and `404.astro`
  - `styles/`
    - Styles for the entire project

## Special mentions

- [React.js Essential Training by Eve Porcello](https://www.linkedin.com/learning/react-js-essential-training-14836121?trk=course_title&upsellOrderOrigin=default_guest_learning): A vital and succinct introduction to the fundamentals of React.
- [B612 font](https://b612-font.com/): The open-sourced font family designed and tested to be used in aircraft cockpits.
- [Catppuccin](https://github.com/catppuccin/catppuccin): The pastel theme that paints the light (latte) and dark (mocha) modes of this website.
- [favicon.io](https://favicon.io/favicon-generator/): Generates favicons with Google Fonts.
- [Vercel](https://vercel.com): Hosts this site
- [Fontsource](https://fontsource.org): Serves the Alata and Playfair Display fonts from this site.

## License

This project is licensed under MIT License. Read LICENSE for more information.
