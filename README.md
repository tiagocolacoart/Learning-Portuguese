# Português ao balcão

App para ajudar alguém a ensinar português de Portugal a americanos, a partir do zero. O objetivo é prático: ir ao café, fazer compras e conversar um pouco.

- **Aulas:** 12 guiões de 60 minutos, com frases para dizer, frases para reconhecer, encenação e missão da semana.
- **Praticar:** cartões, escuta e preços de ouvido.
- **Alunos:** progresso, frases a insistir, notas e cópia de segurança.

É um site estático, sem instalação de dependências nem servidor. Instala-se no telemóvel e funciona sem internet depois da primeira visita.

## Idiomas

O seletor PT | EN fica no topo. Em português, a app fala com o professor. Em inglês, fala com o aluno, para poder estudar sozinho. Sem escolha feita, segue o idioma do aparelho. Para enviar a alguém já em inglês:

https://tiagocolacoart.github.io/Learning-Portuguese/?lang=en

## Pôr online com GitHub Pages

Em **Settings > Pages**, escolha **Deploy from a branch**, depois `main` e `/ (root)`, e guarde. O endereço fica:

https://tiagocolacoart.github.io/Learning-Portuguese/

## Experimentar no computador

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000. Abrir o `index.html` com duplo clique mostra a app, mas sem som.

## Ficheiros

| Ficheiro | Para quê |
|---|---|
| `aulas.js` | Conteúdo das aulas |
| `idioma.js` | Traduções das aulas e lista de modos de dizer (`LIT`) |
| `app.js` | Funcionamento da app |
| `estilo.css` | Aspeto |
| `voz/`, `voz-indice.js` | Gravações e onde está cada frase |
| `sw.js` | Uso sem internet. Mude o número em `V` a cada alteração |
| `ferramentas/juntar-voz.py` | Troca as gravações por outras |

## Dados dos alunos

Ficam só no navegador de cada aparelho. Não são enviados para lado nenhum. Para mudar de aparelho, use **Guardar cópia** e **Repor cópia** em Alunos.

## Licenças

- Gravações em `voz/`: CC BY-NC-SA 4.0, **só uso não comercial**. Ver [voz/LICENCA.md](voz/LICENCA.md).
- Tipo de letra Rethink Sans: SIL Open Font License. Ver [fontes/LICENSE.txt](fontes/LICENSE.txt).
