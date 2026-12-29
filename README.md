# Sofa games

Party games and 3D racing for one TV and lots of phones. Open the site on the TV, then point each phone's camera at the square. No TV? Tap Racing on the front page and race each other on your phones.

Everything is at one address: https://viv537.github.io/sofa-games/

Racing on a computer: arrow keys to drive, Space to drift, Shift to boost. Or hold the mouse button to go, and slide it left or right to steer.

## Changing the games

The files in `showdown/`, `racing/` and `lib/` are the built website. Edit the versions in `source/` instead:

- `source/showdown/index.html`: Sofa Showdown
- `source/racing/`: Sofa Grand Prix
- `source/site/net.js`: the link between phones and the TV
- `source/site/about/`: the privacy and credits page
- `source/site/icons/` and `source/site/fonts/`: app icon, link preview picture and lettering
- `relay/`: the backup route for Wi-Fi networks that block phones from reaching the TV. Cloudflare runs it, using `wrangler.jsonc`, and updates it by itself on every push to main. Check it is up: https://sofa-games.vivekjitparekh123.workers.dev/sofa-status

Then, from `source/`, run `npm install` and `npm run build`, and copy everything in `source/dist/` to the top of the repo.
