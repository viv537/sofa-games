set -e
cd "$(dirname "$0")"; D=dist; rm -rf $D; mkdir -p $D/racing $D/showdown $D/lib
cp node_modules/peerjs/dist/peerjs.min.js $D/lib/; cp node_modules/qrcode-generator/qrcode.js $D/lib/; cp racing/three.min.js $D/racing/
E="node_modules/.bin/esbuild --target=chrome69,safari13 --charset=utf8 --log-level=error"
$E site/net.js > $D/lib/net.js; $E racing/world.js > $D/racing/world.js; $E racing/game.js > $D/racing/game.js
python3 - <<'P'
import re
N='<script src="../lib/peerjs.min.js"></script><script src="../lib/qrcode.js"></script><script src="../lib/net.js"></script>'
def css(s): return re.sub(r'(?<![\w-])inset:auto 0 0 0',"bottom:0;left:0;right:0",s).replace('inset:0','top:0;right:0;bottom:0;left:0')
s=css(open('racing/index.html').read()).replace('<html lang="en">','<html lang="en" data-game="race">').replace('<script src="qr.js"></script>',N)
open('dist/racing/index.html','w').write(s)
s=css(open('showdown/index.html').read()).replace('<html lang="en">','<html lang="en" data-game="show">')
i=s.index('<script>\n{');j=s.rindex('</script>');open('dist/show.js','w').write(s[i+8:j]);s=s[:i]+N+'<script src="game.js"></script>'+s[j+9:]
open('dist/showdown/index.html','w').write(s)
P
$E dist/show.js > $D/showdown/game.js; rm dist/show.js
cp site/hub.html $D/index.html; touch $D/.nojekyll; ls -R $D | head -30
python3 - <<'P'
import re,hashlib,os
for d in('racing','showdown'):
    p=f'dist/{d}/index.html';s=open(p).read()
    def f(m):
        q=os.path.normpath(f'dist/{d}/'+m[1]);return f'<script src="{m[1]}?v={hashlib.md5(open(q,"rb").read()).hexdigest()[:8]}">'
    open(p,'w').write(re.sub(r'<script src="([^"?:]+)">',f,s))
P
