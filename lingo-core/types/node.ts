export type ASTNode =
  | NumberLiteral
  | Identifier
  | BinaryExpression
  | VariableDeclaration;

export interface NumberLiteral {
  type: "NumberLiteral";
  value: number;
}

export interface Identifier {
  type: "Identifier";
  name: string;
}

export interface BinaryExpression {
  type: "BinaryExpression";
  operator: string;
  left: ASTNode;
  right: ASTNode;
}

export interface VariableDeclaration {
  type: "VariableDeclaration";
  identifier: string;
  value: ASTNode;
}
