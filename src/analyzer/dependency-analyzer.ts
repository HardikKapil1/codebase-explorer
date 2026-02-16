import { Project } from "ts-morph";

export function analyzeDependencies(project: Project) {
  const result: {
    className: string;
    dependencies: string[];
  }[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const constructor = cls.getConstructors()[0];
      if (!constructor) return;

      const deps: string[] = [];

      constructor.getParameters().forEach(param => {
        const type = param.getType().getSymbol();
        if (type) {
          deps.push(type.getName());
        }
      });

      result.push({
        className: cls.getName() || "UnnamedClass",
        dependencies: deps,
      });
    });
  });

  return result;
}
