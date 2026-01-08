import fs from "fs";
import { formatValue } from "./FormatResult.helpers";

export class HandleDotEnv {
  private static instance: HandleDotEnv;
  public static init(path: string): HandleDotEnv {
    if (!this.instance) this.instance = new HandleDotEnv(path);

    return this.instance;
  }

  private constructor(path: string) {
    this.dot_env_path = path;
    this.populateValuesMap();
  }

  private dot_env_path: string = "";
  public valuesMap: Map<string, string> = new Map();
  private populateValuesMap(): void {
    const data = fs.readFileSync(this.dot_env_path, { encoding: "utf-8" });
    if (!data) throw new Error("File cannot be accessed!");

    const values = data.split(/\r?\n/);

    const filteredValues = values.filter((value) => value !== "");

    filteredValues.forEach((value): void => {
      const [key, val] = value.split("=");

      const formattedValue = formatValue(val);

      if (!this.valuesMap.has(key)) this.valuesMap.set(key, formattedValue);
    });
  }

  public getDotEnvValue(key: string): string | undefined {
    try {
      if (!this.valuesMap.has(key))
        throw new Error("Key not found in provided .env file!");

      return this.valuesMap.get(key);
    } catch (error) {
      if (error instanceof Error) console.log(error.message);

      return undefined;
    }
  }
}
