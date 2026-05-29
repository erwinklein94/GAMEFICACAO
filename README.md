# Vida em Ascensão — Painel Manual

Este projeto é um painel manual de vida gamificada.

A ideia **não** é o jogo tomar decisões automaticamente. O usuário altera manualmente:

- idade;
- escolaridade;
- área de carreira;
- cargo;
- nível de carreira;
- renda mensal;
- custo mensal;
- reserva;
- patrimônio;
- dívidas;
- moradia;
- veículo;
- cursos;
- formações;
- idiomas;
- atributos;
- metas;
- linha do tempo.

Com isso, o painel atualiza a vida do personagem e mostra:

- onde a pessoa está agora;
- para onde ela está indo;
- quais lacunas existem;
- como está a evolução visual de vida;
- qual é o próximo nível profissional.

## Veículos incluídos

O usuário pode escolher manualmente:

- transporte público / ônibus;
- nenhum veículo;
- bicicleta;
- patinete;
- moto usada;
- carro popular usado;
- carro confortável;
- SUV / carro premium;
- carro esportivo;
- Ferrari;
- veículo personalizado.

## Como rodar

Abra o arquivo `index.html` no navegador.

Não precisa instalar nada.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie estes arquivos:
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
3. Vá em **Settings > Pages**.
4. Em **Build and deployment**, escolha:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Salve.
6. Abra o link gerado pelo GitHub Pages.

## Como os dados são salvos

Os dados ficam salvos no navegador usando `localStorage`.

O usuário também pode:

- exportar o perfil em JSON;
- importar um JSON salvo anteriormente.

## Próximos passos recomendados

- Criar contas/perfis múltiplos.
- Adicionar gráficos de evolução.
- Criar modo "vida real" e modo "personagem fictício".
- Criar checklist de próximos passos.
- Criar sistema de fotos ou avatares personalizados.
- Adicionar metas por área: dinheiro, saúde, estudo, carreira e relações.
