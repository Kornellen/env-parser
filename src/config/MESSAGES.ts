import colors from "colors";

export const HELP_MSG =
  colors.bold(`.env parser by Kornellen`) +
  `

OVERVIEW:
Simple .env parser that allows reading environmental variables via CLI.

SUPPORTED ACTIONS:
getKey - gets value from .env file based on provided key
getAll - displays all environmental values from .env file in table
help - displays help

USAGE:
- getKey
    node dist/parser.js getKey ENV_KEY ENV_FILE_PATH

- getAll
    node dist/parser.js getALL ENV_FILE_PATH

- getHelp
    node dist/parser.js getHelp
`;
