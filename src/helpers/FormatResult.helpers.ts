import { table } from "table";
import { TableElem } from "./types/helpers.types";

export function formatValue(value: string): string {
  let formattedValue = value;

  if (value.startsWith('"')) formattedValue = formattedValue.split('"')[1];

  if (!value.startsWith('"') && value.includes("#"))
    formattedValue = formattedValue.split("#")[0];

  return formattedValue.trim();
}

export const printAllDotEnvValues = (valuesMap: Map<string, string>) => {
  const tableElems: TableElem[] = Array.from(valuesMap.keys()).map(
    (key): TableElem => ({
      key: key,
      value: valuesMap.get(key),
    })
  );
  const tableFormat = tableElems.map((elem): (string | undefined)[] => [
    elem.key,
    elem.value,
  ]);
  console.log(table(tableFormat));
};
