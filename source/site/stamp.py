# gives every script a version from its contents, then lists everything for offline use
import re,sys,hashlib,os
SITE=(sys.argv[1:]+['.'])[0]
md=lambda b:hashlib.md5(b).hexdigest()[:8];files=[]
for d in('racing','showdown'):
    p=f'dist/{d}/index.html';s=open(p).read()
    def f(m):
        q=os.path.normpath(f'dist/{d}/'+m[1]);u=f'{m[1]}?v={md(open(q,"rb").read())}';a=os.path.normpath(d+'/'+u).replace('\\','/')
        if a not in files: files.append(a)
        return f'<script src="{u}">'
    open(p,'w').write(re.sub(r'<script src="([^"?:]+)">',f,s))
L=['showdown/','racing/','about/','manifest.webmanifest']+files+['fonts/'+x for x in sorted(os.listdir('dist/fonts'))]+['icons/icon-192.png','icons/icon-180.png']
h=md(b''.join(open(('dist/'+x.split('?')[0])+('index.html' if x.endswith('/') else ''),'rb').read() for x in L))
open('dist/sw.js','w').write(open(SITE+'/sw.js').read().replace('/*VER*/',h).replace('/*FILES*/',','.join(f"'{x}'" for x in L)))
