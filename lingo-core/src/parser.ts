import type { ASTNode } from "../types/node";
import { TokenType, type Token } from "../types/token";

export function parse({ tokens }: { tokens: Token[] }): ASTNode[] {
  let current = 0;

  function parsePrimary(): ASTNode {
    const token = tokens[current];

    // Number literal
    if (token.type === TokenType.Number) {
      current++;
      return { type: "NumberLiteral", value: Number(token.value) };
    }

    // Identifier
    if (token.type === TokenType.Identifier) {
      current++;
      return { type: "Identifier", name: token.value };
    }

    // Variable declaration: let x = ...
    if (token.type === TokenType.Let) {
      current++; // skip 'let'
      const idToken = tokens[current++];
      if (idToken.type !== TokenType.Identifier)
        throw new Error("Expected variable name after 'let'");

      const eqToken = tokens[current++];
      if (eqToken.type !== TokenType.Equal)
        throw new Error("Expected '=' after variable name");

      const value = parseExpression(); // parse the value
      return {
        type: "VariableDeclaration",
        identifier: idToken.value,
        value,
      };
    }

    throw new Error(`Unexpected token: ${token.type}`);
  }

  function parseExpression(): ASTNode {
    let left = parsePrimary();

    while (
      current < tokens.length &&
      [
        TokenType.Plus,
        TokenType.Minus,
        TokenType.Star,
        TokenType.Slash,
      ].includes(tokens[current].type)
    ) {
      const operatorToken = tokens[current++];
      const right = parsePrimary();
      left = {
        type: "BinaryExpression",
        operator: operatorToken.value,
        left,
        right,
      };
    }

    return left;
  }

  const ast: ASTNode[] = [];
  while (current < tokens.length && tokens[current].type !== TokenType.EOF) {
    ast.push(parseExpression());
  }
  return ast;
}
