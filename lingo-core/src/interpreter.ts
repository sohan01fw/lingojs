import type { Environment } from "../types/interpreter";
import type { ASTNode } from "../types/node";

export function evaluate({
  node,
  env,
}: {
  node: ASTNode;
  env: Environment;
}): any {
  switch (node.type) {
    case "NumberLiteral":
      return node.value;

    case "Identifier":
      if (env[node.name] === undefined)
        throw new Error(`Undefined variable: ${node.name}`);
      return env[node.name];

    case "BinaryExpression":
      const left = evaluate({ node: node.left, env });
      const right = evaluate({ node: node.right, env });
      switch (node.operator) {
        case "+":
          return left + right;
        case "-":
          return left - right;
        case "*":
          return left * right;
        case "/":
          return left / right;
        default:
          throw new Error(`Unknown operator: ${node.operator}`);
      }

    case "VariableDeclaration":
      const value = evaluate({ node: node.value, env });
      env[node.identifier] = value;
      return value;

    default:
      throw new Error(`Unknown AST node type: ${node}`);
  }
}
