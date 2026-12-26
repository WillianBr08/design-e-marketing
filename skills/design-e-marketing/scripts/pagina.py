#!/usr/bin/env python3
"""Confere um HTML local em 320, 390, 768 e 1280 px: normal, texto a 200% e espaçamento ampliado (WCAG 1.4.12).
Aponta rolagem lateral, texto fora da tela e alvo de toque menor que 24 px. Salva capturas.
Uso: pagina.py arquivo.html [pasta-das-capturas]"""
import html, json, os, re, shutil, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

if len(sys.argv) < 2 or not os.path.isfile(sys.argv[1]): sys.exit(__doc__)
arq = os.path.abspath(sys.argv[1]); base = os.path.dirname(arq)
nav = next((shutil.which(n) for n in ('chromium', 'google-chrome-stable', 'google-chrome', 'chrome', 'brave') if shutil.which(n)), None)
if not nav: sys.exit('Nenhum navegador Chromium encontrado. Confira a página com a ferramenta de navegador.')
tmp = tempfile.mkdtemp(prefix='pagina-'); cap = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else tempfile.mkdtemp(prefix='capturas-')
os.makedirs(cap, exist_ok=True)
MEDE = '''<script>addEventListener('load',()=>setTimeout(()=>{const W=document.documentElement.clientWidth,fora=[],alvo=[];
const ve=e=>{const s=getComputedStyle(e);return s.visibility!='hidden'&&s.display!='none'&&+s.opacity>0};
document.querySelectorAll('h1,h2,h3,h4,p,a,button,label,li,td,span,time').forEach(e=>{const g=document.createRange();g.selectNodeContents(e);const b=g.getBoundingClientRect();
if(b.width>2&&ve(e)&&((b.right>W+1&&b.left<W)||(b.left<-1&&b.right>0)))fora.push(e.tagName.toLowerCase()+' "'+e.textContent.trim().slice(0,24)+'"')});
document.querySelectorAll('a,button,input,select,textarea,[role=button]').forEach(e=>{const b=e.getBoundingClientRect();
if(b.width>2&&ve(e)&&getComputedStyle(e).display!='inline'&&(b.height<24||b.width<24))alvo.push((e.textContent||e.name||e.type||'').trim().slice(0,24)+' '+Math.round(b.width)+'x'+Math.round(b.height))});
parent.postMessage({rola:document.documentElement.scrollWidth-W,fora:[...new Set(fora)].slice(0,8),alvo:[...new Set(alvo)].slice(0,8)},'*')},500))</script>'''
COND = {'normal': '', 'texto 200%': '<style>html{font-size:200%!important}</style>',
        'espaçado': '<style>*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}</style>'}
orig = open(arq, encoding='utf-8').read(); LARG = (320, 390, 768, 1280)
b = '' if re.search(r'<base\b', orig, re.I) else f'<base href="file://{html.escape(base)}/">'

def variante(extra):
    s = re.sub(r'(<head[^>]*>)', lambda m: m[1] + b, orig, count=1, flags=re.I) if re.search(r'<head', orig, re.I) else b + orig
    fim = extra + MEDE
    return re.sub(r'</body>', lambda m: fim + m[0], s, count=1, flags=re.I) if re.search(r'</body>', s, re.I) else s + fim

def roda(args, k):
    return subprocess.run([nav, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                           f'--user-data-dir={tmp}/u{k}', '--virtual-time-budget=6000', *args], capture_output=True, text=True, timeout=50).stdout

try:
    quadros = ''
    for i, (n, c) in enumerate(COND.items()):
        open(f'{tmp}/{i}.html', 'w', encoding='utf-8').write(variante(c))
        quadros += ''.join(f'<iframe name="{w} px, {n}" src="{i}.html" width="{w}" height="900"></iframe>' for w in LARG)
    open(f'{tmp}/q.html', 'w', encoding='utf-8').write('<meta charset=utf8><pre id=o></pre>' + quadros + '''<script>addEventListener('message',e=>{
const f=[...document.querySelectorAll('iframe')].find(i=>i.contentWindow===e.source);if(f)o.textContent+=JSON.stringify([f.name,e.data])+'\\n'})</script>''')
    with ThreadPoolExecutor(3) as ex:
        med = ex.submit(roda, ['--dump-dom', f'file://{tmp}/q.html'], 'm')
        fotos = [ex.submit(roda, [f'--window-size={max(w, 500)},{1000}', f'--screenshot={cap}/{w}.png', f'file://{arq}'], w) for w in (768, 1280)]
        dom = med.result(); [f.result() for f in fotos]
    linhas = [json.loads(html.unescape(l)) for l in re.search(r'<pre id="o">(.*?)</pre>', dom, re.S)[1].splitlines() if l.strip()]
finally:
    shutil.rmtree(tmp, ignore_errors=True)
ruim = 0
for nome, d in linhas:
    p = ([f'rola {d["rola"]} px para o lado'] if d['rola'] > 1 else []) + (['fora da tela: ' + '; '.join(d['fora'])] if d['fora'] else []) + (['toque pequeno: ' + '; '.join(d['alvo'])] if d['alvo'] else [])
    ruim += bool(p); print(('FALHA ' if p else 'ok    ') + nome + (': ' + ' | '.join(p) if p else ''))
if len(linhas) < len(COND) * len(LARG): print(f'ATENÇÃO: só {len(linhas)} de {len(COND) * len(LARG)} medições voltaram.'); ruim += 1
print('Capturas de 768 e 1280 px em', cap, '(para o celular, use o navegador com emulação).'); sys.exit(1 if ruim else 0)
