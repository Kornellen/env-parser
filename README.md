![Static Badge](https://img.shields.io/badge/typescript-151b23?logo=TypeScript)
![Static Badge](https://img.shields.io/badge/.env-151b23?logo=.env)
![Static Badge](https://img.shields.io/badge/Node.js-151b23?logo=nodedotjs)
![GitHub License](https://img.shields.io/github/license/Kornellen/env-parser)

# Simple .env file CLI parser

Simple CLI .env parser. Returns specific key and value or all keys and values from `.env` file in table format. Uses TypeScript.

## Instalation

```bash
git clone https://github.com/Kornellen/env-parser

cd env-parser

npm install

npm run build
```

## Usage

Both examples use data from `.env.example` file

### Parsing .env file in the same location

```bash
node dist/parser.js getKey NODE_ENV .env.example
# OUTPUT:
#╔══════════╤═════════════╗
#║ NODE_ENV │ Production  ║
#╚══════════╧═════════════╝
```

### Parsing .env file in other location

```bash
node dist/parser.js getKey NODE_ENV ~/Projects/api/.env.example
# OUTPUT:
#╔══════════════╤═══════════════════════════════════════╗
#║ DATABASE_URL │ postgres://user:passwd@server:port/db ║
#╚══════════════╧═══════════════════════════════════════╝
```

### Available commands

| Command |                  Description                  |
| ------- | :-------------------------------------------: |
| getKey  | Displays specific key from provided .env file |
| getAll  |   Displays all keys from provided .env file   |
| getHelp |                 Displays help                 |

## License

Project is under MIT [LICENSE](LICENSE)
