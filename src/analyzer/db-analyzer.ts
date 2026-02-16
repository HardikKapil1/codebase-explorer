import { Project, SyntaxKind } from "ts-morph";

export function analyzeDatabaseUsage(project: Project) {
  const dbUsage: {
    service: string;
    operations: string[];
  }[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const injectable = cls.getDecorator("Injectable");
      if (!injectable) return;

      const serviceName = cls.getName();
      if (!serviceName) return;

      const operations: string[] = [];

      cls.getMethods().forEach(method => {
        const calls = method.getDescendantsOfKind(
          SyntaxKind.CallExpression
        );

        calls.forEach(call => {
          const expression = call.getExpression().getText();

          if (
            expression.endsWith(".save") ||
            expression.endsWith(".update") ||
            expression.endsWith(".delete") ||
            expression.endsWith(".remove") ||
            expression.endsWith(".find") ||
            expression.endsWith(".findOne")
          ) {
            operations.push(expression);
          }
        });
      });

      if (operations.length > 0) {
        dbUsage.push({
          service: serviceName,
          operations,
        });
      }
    });
  });

  return dbUsage;
}
