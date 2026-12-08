# Lavação - Dashboard (React + json-server)

Aplicativo com cara de celular para gerenciar uma lavação de carros.
Feito em **React** (com Vite), usando o **json-server** como back-end.

## Funcionalidades

- **Início (dashboard):** total de clientes, veículos, serviços, ordens abertas,
  faturamento das ordens fechadas e lista das próximas ordens abertas.
- **CRUD completo (listar, cadastrar, editar, excluir)** nos 4 endpoints:

| Endpoint | O que guarda |
|---|---|
| `/clientes` | nome, celular, e-mail, endereço, tipo |
| `/veiculos` | placa, cliente, modelo, cor, observações |
| `/servicos` | descrição, valor, pontos, categoria |
| `/ordens_servico` | veículo, data, total, desconto, status |

`/modelos` e `/cores` também estão no `db.json`, mas só servem para preencher
os campos de seleção do veículo (não têm tela própria).

## Como rodar

Precisa ter o Node.js instalado (versão 18 ou mais nova).

1. Abra o terminal na pasta do projeto e instale as dependências:
   ```
   npm install
   ```
2. Suba a API (fica em http://localhost:3000):
   ```
   npm run api
   ```
3. Em **outro** terminal, rode o React:
   ```
   npm run dev
   ```
4. Abra o endereço que aparecer (normalmente http://localhost:5173).
5. Para ver como celular: F12 → ícone de dispositivo móvel (Ctrl+Shift+M).

Os dois terminais precisam ficar abertos: um com a API e outro com o React.

## Arquivos

- `db.json` – dados (back-end do json-server)
- `src/api.js` – chamadas `fetch` (GET, POST, PUT, DELETE)
- `src/recursos.js` – campos de cada um dos 4 recursos
- `src/util.js` – formatar dinheiro e data
- `src/App.jsx` – componente principal, guarda qual tela está aberta (`useState`)
- `src/components/Dashboard.jsx` – tela inicial com os números
- `src/components/Crud.jsx` – tela de listar/editar/excluir (a mesma para os 4 recursos)
- `src/components/Formulario.jsx` – formulário de cadastro e edição
- `src/components/MenuInferior.jsx` – menu de baixo, estilo aplicativo
- `src/style.css` – visual de aplicativo móvel
