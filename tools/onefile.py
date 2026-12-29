"""Packs dist/ into a single page that opens without a web server.  python3 tools/onefile.py <out.html>"""
import base64,re,sys,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','dist'); rd=lambda n,m='rb':open(os.path.join(D,n),m).read(); b=lambda n:base64.b64encode(rd(n)).decode()
h=rd('index.html').decode(); css=rd('pith.css').decode(); js=rd('pith.js').decode()
css=re.sub(r'url\((["\']?)\.?/?(shrikhand|sofia)\.woff2\1\)',lambda m:f"url(data:font/woff2;base64,{b(m[2]+'.woff2')})",css); assert css.count('data:font')==2,css.count('data:font')
h=re.sub(r'<link rel="(preload|manifest)"[^>]*>','',h); h=re.sub(r'<link rel="(apple-touch-icon)"[^>]*>','',h); h=h.replace('href="icon.png"',f'href="data:image/png;base64,{b("icon.png")}"')
h=re.sub(r'<link rel="stylesheet"[^>]*>',lambda m:'<style>'+css+'</style>',h)
shim="<script>(()=>{const U=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),F={'sound.json':'%s','sound.bin':'%s'},f=window.fetch;window.fetch=(u,...a)=>{const k=String(u).split('/').pop();return F[k]?Promise.resolve(new Response(U(F[k]))):f(u,...a)}})()</script>"%(b('sound.json'),b('sound.bin'))
h,n=re.subn(r'<script[^>]*src="pith\.js[^"]*"[^>]*></script>',lambda m:shim+'<script type="module">'+js.replace('</script','<\\/script')+'</script>',h); assert n==1,n
open(sys.argv[1],'w').write(h); print(sys.argv[1],len(h)//1024,'KB')
