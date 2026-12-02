import sys,shutil,os
src=open('/home/user/sanhuu/index.html').read()
lib=open('/tmp/claude-0/t/node_modules/xlsx/dist/xlsx.full.min.js').read()
tag='<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>'
assert tag in src
src=src.replace(tag,'<script>'+lib.replace('</script','<\\/script')+'</script>')
head='<!doctype html><html lang="mn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-title" content="Санхүү"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-capable" content="yes"><script>window.PDFJS_BASE="./"</script><style>:root{padding:0}body{margin:0}header.top{padding-top:calc(14px + env(safe-area-inset-top,0px))!important}[hidden]{display:none!important}</style></head><body>'
tail='<script>if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>r.update()).catch(()=>{})</script></body></html>'
open(sys.argv[1],'w').write(head+src+tail)

d=os.path.dirname(os.path.abspath(sys.argv[1]))
for f in ['pdf.min.js','pdf.worker.min.js']:shutil.copy('/tmp/claude-0/t/node_modules/pdfjs-dist/build/'+f,os.path.join(d,f))
