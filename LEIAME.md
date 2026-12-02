# Sublime Doces – Cardápio digital

## Executar localmente
Abra `index.html` com duplo clique. Para testar como no site real: na pasta do projeto, rode `python3 -m http.server 8000` e acesse http://localhost:8000.

## Substituir imagens
Coloque suas fotos em `assets/images/` com os mesmos nomes usados em `js/script.js` (ex.: `hero.jpg`, `sobre.jpg`, `bolo-brigadeiro.jpg`), ou mude o campo `image` de cada produto. Sem a foto, aparece um ícone de cupcake no lugar. Dica: use JPG de até ~150 KB.

## Alterar produtos e preços
Tudo fica no início de `js/script.js`:
- `PRODUCTS`: cardápio tradicional. `NATAL_PRODUCTS`: encomendas de Natal.
- Para adicionar, copie um bloco `{ ... }` e mude nome, descrição, imagem e categoria.
- Preço: campo `price` dentro de `options` (use `null` para "Preço a combinar"). Vários tamanhos = várias `options`.
- Os preços atuais são demonstrativos. Para remover o aviso, use `mostrarAvisoDemo: false`.

## Configurar o WhatsApp
Em `CONFIG.whatsapp`, coloque só números com país e DDD (ex.: `"5511999999999"`). Enquanto estiver vazio, o WhatsApp abre sem contato definido.

## Publicar grátis
**GitHub Pages:** crie um repositório, envie os arquivos (index.html na raiz), vá em Settings > Pages, escolha a branch `main` e a pasta `/ (root)`. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
**Vercel:** crie conta em vercel.com, clique em Add New > Project, importe o repositório do GitHub (ou arraste a pasta) e clique em Deploy.
