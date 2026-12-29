# turns the two game pages into website pages: own fonts, icon, app settings, separate scripts
import re,sys,os
SHOW,RACE,OUT,SITE=(sys.argv[1:5]+['.'])[:4]
N='<script src="../lib/peerjs.min.js"></script><script src="../lib/qrcode.js"></script><script src="../lib/net.js"></script>'
f=lambda n,w,u,st='normal':"@font-face{font-family:'%s';font-weight:%s;font-style:%s;font-display:swap;src:url(../fonts/%s.woff2) format('woff2')}"%(n,w,st,u)
SF=f('Titan One',400,'titan')+''.join(f('Baloo 2',w,'baloo-%d'%w)for w in(500,700,800));RF=f('Archivo','100 900','archivo')+f('Archivo',800,'archivo-italic','italic')
def css(s): return re.sub(r'(?<![\w-])inset:auto 0 0 0',"bottom:0;left:0;right:0",s).replace('inset:0','top:0;right:0;bottom:0;left:0')
def head(title,desc,col,path): return f'''<meta name="description" content="{desc}"><meta name="theme-color" content="{col}"><meta name="color-scheme" content="light dark"><meta name="format-detection" content="telephone=no">
<link rel="manifest" href="../manifest.webmanifest"><link rel="icon" href="../icons/icon-192.png"><link rel="apple-touch-icon" href="../icons/icon-180.png"><meta name="apple-mobile-web-app-title" content="{title}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://viv537.github.io/sofa-games/{path}/"><meta property="og:image" content="https://viv537.github.io/sofa-games/icons/share.png"><meta name="twitter:card" content="summary_large_image">
'''
SW="<script>if('serviceWorker'in navigator&&location.protocol=='https:'||location.hostname=='localhost'&&'serviceWorker'in navigator)addEventListener('load',function(){navigator.serviceWorker.register('../sw.js').catch(function(){})})</script>"
SLOW="<script>setTimeout(function(){var h=document.querySelector('#app .top p');if(h&&/cushions/.test(h.textContent))h.innerHTML='This is taking a while. Check your internet, then <a href=\"\" style=\"color:inherit\">try again</a>.'},12000)</script>"
def page(s,fonts,h):
    s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s);n=len(re.findall(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>\n?',s));assert n==1
    s=re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>\n?',h,s);return s.replace('<style>','<style>'+fonts,1).replace('</body>',SW+'</body>')
s=css(open(RACE+'/index.html').read()).replace('<html lang="en">','<html lang="en" data-game="race">').replace('<script src="qr.js"></script>',N)
open('dist/racing/index.html','w').write(page(s,RF,head('Sofa Grand Prix','3D racing for up to 14 friends. Your phone is the steering wheel.','#12151b','racing')))
s=css(open(SHOW).read()).replace('<html lang="en">','<html lang="en" data-game="show">').replace('<meta name="viewport"','<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="viewport"',1)
i=s.index('<script>\n{');j=s.rindex('</script>');open(OUT,'w').write(s[i+8:j]);s=s[:i]+SLOW+N+'<script src="game.js"></script>'+s[j+9:]
open('dist/showdown/index.html','w').write(page(s,SF,head('Sofa Showdown','Party games and 3D racing for the whole room. Your phone is the controller.','#d32b1c','showdown')))
open('dist/about/index.html','w').write(open(SITE+'/about/index.html').read().replace('/*FONTS*/',SF))
rel=re.search(r"var RELAY='([^']*)'",open(SITE+'/net.js').read())[1]
os.makedirs('dist/check',exist_ok=True)
open('dist/check/index.html','w').write(open(SITE+'/check/index.html').read().replace('/*FONTS*/',SF).replace('/*RELAY*/',rel))
import json
root=open(SITE+'/hub.html').read().replace('<!--HEAD-->',head('Sofa Showdown','Party games and 3D racing for the whole room. Your phone is the controller.','#d32b1c','').replace('../','').replace('sofa-games//','sofa-games/'))
open('dist/index.html','w').write(root)
# any mistyped address inside the site still lands in the game
open('dist/404.html','w').write(root.replace("'showdown/'","'/sofa-games/showdown/'").replace('href="showdown/"','href="/sofa-games/showdown/"').replace('href="manifest','href="/sofa-games/manifest').replace('href="icons','href="/sofa-games/icons'))
I=lambda n,z,p:{"src":f"icons/{n}.png","sizes":f"{z}x{z}","type":"image/png","purpose":p}
json.dump({"id":"/sofa-games/","name":"Sofa Showdown","short_name":"Sofa Showdown","description":"Party games and 3D racing for the whole room. Your phone is the controller.","start_url":"showdown/","scope":"./","display":"standalone","orientation":"any","background_color":"#d32b1c","theme_color":"#d32b1c","lang":"en-GB","categories":["games","entertainment"],"icons":[I('icon-192',192,'any'),I('icon-512',512,'any'),I('mask-512',512,'maskable')],"shortcuts":[{"name":"Sofa Grand Prix","short_name":"Racing","url":"racing/","icons":[I('icon-192',192,'any')]}]},open('dist/manifest.webmanifest','w'),indent=1)
