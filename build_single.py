"""يدمج المشروع في ملف HTML واحد (للنشر السريع): python3 build_single.py"""
import re,base64,mimetypes,pathlib
r=pathlib.Path(__file__).parent
h=(r/'index.html').read_text(encoding='utf-8')
h=re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">',lambda m:'<style>'+(r/m.group(1)).read_text(encoding='utf-8')+'</style>',h)
h=re.sub(r'<script src="(js/[^"]+)"></script>',lambda m:'<script>'+(r/m.group(1)).read_text(encoding='utf-8')+'</script>',h)
def uri(m):
    p=r/m.group(2); mt=mimetypes.guess_type(p.name)[0] or 'video/mp4'
    return m.group(1)+'data:'+mt+';base64,'+base64.b64encode(p.read_bytes()).decode()+m.group(3)
h=re.sub(r'(src="|poster=")(assets/[^"]+)(")',uri,h)
out=pathlib.Path('/mnt/user-data/outputs/portfolio-single.html'); out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(h,encoding='utf-8'); print(out,round(out.stat().st_size/1e6,2),'MB')
