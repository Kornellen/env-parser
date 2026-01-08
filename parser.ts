import colors from "colors";
import { HELP_MSG } from "./src/config/MESSAGES";
import { printAllDotEnvValues } from "./src/helpers/FormatResult.helpers";
import { HandleDotEnv } from "./src/helpers/HandleDotEnv.helpers";
import path from "node:path";
import { validateArgvs } from "./src/helpers/validateArgvs.helpers";
import { table } from "table";
import { USAGE_ERROR_ENUM } from "./src/config/config.types";

colors.enabled;

validateArgvs(process.argv.length < 3, USAGE_ERROR_ENUM.EMPTY_ARGV, false);

let DOT_ENV_FILE_PATH = "";

let handleDotEnv;

switch (process.argv[2]) {
  case "getKey":
    validateArgvs(process.argv[4] === "", USAGE_ERROR_ENUM.BAD_getKey);

    DOT_ENV_FILE_PATH = path.resolve(process.argv[4]);

    handleDotEnv = HandleDotEnv.init(DOT_ENV_FILE_PATH);

    console.log(
      table([[process.argv[3], handleDotEnv.getDotEnvValue(process.argv[3])]])
    );
    break;
  case "getAll":
    validateArgvs(process.argv[3] === undefined, USAGE_ERROR_ENUM.BAD_getAll);

    DOT_ENV_FILE_PATH = path.resolve(process.argv[3]);

    handleDotEnv = HandleDotEnv.init(DOT_ENV_FILE_PATH);
    printAllDotEnvValues(handleDotEnv.valuesMap);
    break;
  case "getHelp":
    console.log(HELP_MSG);
    break;
  default:
    console.error("Provided action is not available");
    process.exit(1);
}
