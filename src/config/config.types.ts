export enum USAGE_ERROR_ENUM {
  "EMPTY_ARGV" = "ts-node index.ts <getAll | getKey | getHelp> ...",
  "BAD_getAll" = "ts-node index.ts getAll PATH_TO_ENV_FILE",
  "BAD_getKey" = "ts-node index.ts getAll PATH_TO_ENV_FILE",
}
