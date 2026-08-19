# The English Studio — Site de Apresentação

Página web de apresentação para o curso de inglês online **The English Studio**, criada a partir do documento de estrutura fornecido.

## Estrutura do projeto

```
the-english-studio/
├── index.html          ← página principal (abra este arquivo no navegador)
├── README.md           ← instruções deste projeto
├── css/
│   └── estilo.css      ← folhas de estilo (cores, fontes, layout)
├── js/
│   └── script.js       ← menu mobile, FAQ e envio do formulário para o WhatsApp
└── imagens/
    ├── hero-bg.png     ← imagem de fundo da capa
    ├── professora.png  ← retrato da professora (seção "Sobre mim")
    ├── aulas.png       ← imagem ilustrativa das aulas online
    ├── dicas-blog.png  ← imagem da seção "Dicas de Inglês"
    └── favicon.png     ← ícone do site na aba do navegador
```

## Como rodar o projeto

1. Descompacte/abra a pasta `the-english-studio`.
2. Dê um clique duplo no arquivo **`index.html`** para abrir no navegador.

> **Dica:** como o site usa a fonte do Google Fonts, é recomendável ter conexão com a internet na primeira carga. Todo o restante funciona offline, sem necessidade de servidor.

## Personalizações importantes

### 1. Número de WhatsApp

O número de WhatsApp configurado no site é o **(24) 99217-7704**, formatado como `5524992177704` (código do Brasil + DDD + número). Caso precise alterá-lo no futuro:

1. Abra o arquivo `js/script.js` e edite a linha:
   ```js
   const NUMERO_WHATSAPP = '5524992177704';
   ```
2. No `index.html`, substitua todas as ocorrências de `wa.me/5524992177704`.

### 2. Depoimentos

Os dois depoimentos do site são os exemplos do documento original. **Substitua por depoimentos reais de alunos** (com autorização), adicionando nome, idade e profissão, se desejado. Basta editar os blocos `<blockquote class="depoimento">` no `index.html`.

### 3. Foto real da professora

A foto real da Ana Maria já está aplicada em dois lugares do site:

- `imagens/professora.png` — exibida na seção "Sobre mim".
- `imagens/hero-bg.png` — usada como fundo da capa (mesma foto, recortada/ancorada para que o rosto fique à direita).

Se a foto for trocada no futuro, atualize os dois arquivos mantendo os mesmos nomes.

## Funcionalidades incluídas

- Menu fixo com navegação entre seções (responsivo, com menu hambúrguer no celular).
- Seção "Início" com título forte, benefícios e chamada para ação.
- Seção "Sobre a professora" com credenciais e formação.
- Seção "Para quem são minhas aulas?" com 6 públicos-alvo.
- Seção "Como funciona" em 4 passos simples.
- Seção "Minha metodologia" com as 5 etapas do processo.
- Seção "Depoimentos" com avaliações.
- Seção "Dicas de Inglês" com lista de temas para blog futuro.
- Seção "FAQ" com acordeão interativo.
- Formulário de agendamento que abre o WhatsApp com mensagem pronta.
- Botão flutuante de WhatsApp em todos os pontos da página.
