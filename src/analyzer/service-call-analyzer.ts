import { Project, SyntaxKind } from "ts-morph";

export function analyzeServiceCalls(project: Project) {
  const calls: {
    service: string;
    calls: string[];
  }[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const injectable = cls.getDecorator("Injectable");
      if (!injectable) return;

      const serviceName = cls.getName();
      if (!serviceName) return;

      const methodCalls: string[] = [];

      cls.getMethods().forEach(method => {
        const callExpressions = method.getDescendantsOfKind(
          SyntaxKind.CallExpression
        );

        callExpressions.forEach(call => {
          const expression = call.getExpression();
          methodCalls.push(expression.getText());
        });
      });

      calls.push({
        service: serviceName,
        calls: methodCalls,
      });
    });
  });

  return calls;
}
