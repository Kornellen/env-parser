import colors from "colors";
import { USAGE_ERROR_ENUM } from "../config/config.types";
export function validateArgvs(
  condition: boolean,
  msg: USAGE_ERROR_ENUM,
  isStopping: boolean = true
): void {
  if (condition) {
    console.log("\tCorrect usage\n".red + colors.bold(`${msg}`));
    if (isStopping) process.exit(1);
  }
}
