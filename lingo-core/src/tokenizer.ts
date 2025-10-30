import { TokenType, type Token } from "../types/token";

export function tokenize({ input }: { input: string }): Token[] {
  const tokens: Token[] = [];
  let current = 0;

  while (current < input.length) {
    const char = input[current];

    // handle spaces
    if (/\s/.test(char)) {
      current++;
      continue;
    }

    // handle numbers
    if (/[0-9]/.test(char)) {
      let value = "";
      while (/[0-9]/.test(input[current])) {
        value += input[current++];
      }
      tokens.push({ type: TokenType.Number, value });
      continue;
    }

    // handle identifiers / keywords
    if (/[a-z]/i.test(char)) {
      let value = "";
      while (/[a-z]/i.test(input[current])) {
        value += input[current++];
      }
      const type = value === "let" ? TokenType.Let : TokenType.Identifier;
      tokens.push({ type, value });
      continue;
    }

    // handle single-character operators
    switch (char) {
      case "=":
        tokens.push({ type: TokenType.Equal, value: "=" });
        break;
      case "+":
        tokens.push({ type: TokenType.Plus, value: "+" });
        break;
      case "-":
        tokens.push({ type: TokenType.Minus, value: "-" });
        break;
      case "*":
        tokens.push({ type: TokenType.Star, value: "*" });
        break;
      case "/":
        tokens.push({ type: TokenType.Slash, value: "/" });
        break;
      case "(":
        tokens.push({ type: TokenType.LParen, value: "(" });
        break;
      case ")":
        tokens.push({ type: TokenType.RParen, value: ")" });
        break;
      default:
        throw new Error(`Unexpected character: ${char}`);
    }

    current++;
  }

  tokens.push({ type: TokenType.EOF, value: "" });
  return tokens;
}
