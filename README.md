# Sofa games

Party games for one TV and lots of phones. Open the site on the TV, then point each phone's camera at the square.

Play: https://viv537.github.io/sofa-games/

## Changing the games

The files in `showdown/`, `racing/` and `lib/` are the built website. Edit the versions in `source/` instead:

- `source/showdown/index.html`: Sofa Showdown
- `source/racing/`: Sofa Grand Prix
- `source/site/net.js`: the link between phones and the TV
- `source/site/about/`: the privacy and credits page
- `source/site/icons/` and `source/site/fonts/`: app icon, link preview picture and lettering
- `relay/`: the backup route for Wi-Fi networks that block phones from reaching the TV

Then, from `source/`, run `npm install` and `npm run build`, and copy everything in `source/dist/` to the top of the repo.
