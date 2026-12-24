# Sofa games

Two party games for one TV and lots of phones. Open the site on the TV, scan the QR code on each phone.

Play: https://viv537.github.io/sofa-games/

## Changing the games

The files in `showdown/`, `racing/` and `lib/` are the built website. Edit the versions in `source/` instead:

- `source/showdown/index.html`: Sofa Showdown
- `source/racing/`: Sofa Grand Prix
- `source/site/`: the home page and the phone-to-TV link

Then, from `source/`, run `npm install` and `npm run build`, and copy everything in `source/dist/` to the top of the repo.
