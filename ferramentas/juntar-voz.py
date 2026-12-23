#!/usr/bin/env python3
"""Junta gravações soltas nos ficheiros voz/1..13.mp3 e refaz voz-indice.js.

Uso, a partir da pasta do projeto:
  python3 ferramentas/juntar-voz.py --lista          mostra os ficheiros precisos e a frase de cada um
  python3 ferramentas/juntar-voz.py PASTA            junta PASTA/<nome>.mp3 (exemplo: PASTA/boa-tarde.mp3)
"""
import json, os, re, sys, unicodedata

U = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove'.split()
D = 'x x vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split()

def nome(t):
    t = ''.join(c for c in unicodedata.normalize('NFD', t) if not unicodedata.combining(c)).lower()
    return re.sub('^-|-$', '', re.sub('[^a-z0-9]+', '-', t))

def num(n):
    return U[n] if n < 20 else D[n // 10] + (' e ' + U[n % 10] if n % 10 else '')

def preco(c):
    e, x = divmod(c, 100)
    if not e:
        return num(x) + ' cêntimos'
    return num(e) + (' euro' if e == 1 else ' euros') + (' e ' + num(x) if x else '')

def frases():
    """{nome: (grupo, texto)}; grupos 1 a 12 são aulas, 13 são os preços."""
    g = {}
    for n, aula in enumerate(open('aulas.js', encoding='utf-8').read().split("{t:'")[1:], 1):
        textos = [l.split('|')[0] for m in re.findall(r'\b[do]:`([^`]+)`', aula) for l in m.split('\n')]
        textos += [l[2:].split('|')[0] for l in re.search(r'\br:`([^`]+)`', aula)[1].split('\n')]
        for t in textos:
            if not t.startswith('Do you'):
                g.setdefault(nome(t), (n, t))
    for c in json.loads(re.search(r'const PR=(\[[^\]]*\])', open('app.js', encoding='utf-8').read())[1]):
        g[nome(preco(c))] = (13, preco(c))
    return g

def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    g = frases()
    if sys.argv[1] == '--lista':
        for k, (n, t) in g.items():
            print(f'{n}\t{k}.mp3\t{t}')
        return
    pasta = sys.argv[1]
    falta = [k for k in g if not os.path.exists(f'{pasta}/{k}.mp3')]
    if falta:
        sys.exit('Faltam %d gravações:\n%s' % (len(falta), '\n'.join(falta)))
    dados, indice = {}, {}
    for k, (n, _) in g.items():
        b = open(f'{pasta}/{k}.mp3', 'rb').read()
        d = dados.setdefault(n, bytearray())
        indice[k] = [n, len(d), len(b)]
        d += b
    for n, d in dados.items():
        open(f'voz/{n}.mp3', 'wb').write(d)
    topo = open('voz-indice.js', encoding='utf-8').read().split('const VI=')[0]
    open('voz-indice.js', 'w', encoding='utf-8').write(topo + 'const VI=' + json.dumps(indice, separators=(',', ':')) + ';\n')
    print(len(indice), 'gravações em', len(dados), 'ficheiros. Mude o número em sw.js.')

if __name__ == '__main__':
    main()
