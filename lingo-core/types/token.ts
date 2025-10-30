export enum TokenType {
  Let = "LET",
  Identifier = "IDENTIFIER",
  Number = "NUMBER",
  Equal = "EQUAL",
  Plus = "PLUS",
  Minus = "MINUS",
  Star = "STAR",
  Slash = "SLASH",
  LParen = "LPAREN",
  RParen = "RPAREN",
  EOF = "EOF",
}

export interface Token {
  type: TokenType;
  value: string;
}
