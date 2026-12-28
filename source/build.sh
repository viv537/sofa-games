set -e
cd "$(dirname "$0")"; D=dist; rm -rf $D; mkdir -p $D/racing $D/showdown $D/lib $D/fonts $D/icons $D/about
cp node_modules/peerjs/dist/peerjs.min.js $D/lib/; cp node_modules/qrcode-generator/qrcode.js $D/lib/; cp racing/three.min.js $D/racing/; cp site/fonts/*.woff2 $D/fonts/; cp site/icons/*.png $D/icons/
E="node_modules/.bin/esbuild --target=chrome69,safari13 --charset=utf8 --log-level=error"
$E site/net.js > $D/lib/net.js; $E racing/world.js > $D/racing/world.js; $E racing/game.js > $D/racing/game.js
touch $D/.nojekyll
cp site/about/licences.txt $D/about/
python3 site/pages.py showdown/index.html racing dist/show.js site
$E dist/show.js > $D/showdown/game.js; rm dist/show.js
python3 site/stamp.py site
