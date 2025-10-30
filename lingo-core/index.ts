import { evaluate } from "./src/interpreter";
import { parse } from "./src/parser";
import { tokenize } from "./src/tokenizer";
import type { Environment } from "./types/interpreter";

export function run({ code }: { code: string }) {
  const tokens = tokenize({ input: code });
  const ast = parse({ tokens });
  const env: Environment = {};

  for (const node of ast) {
    const result = evaluate({ node, env });
    console.log(result);
    return result;
  }
}
