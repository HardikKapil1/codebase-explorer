import { Project } from "ts-morph";
import { ControllerInfo } from "../types/analysis-result";

export function analyzeControllers(project: Project): ControllerInfo[] {
  const controllers: ControllerInfo[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const controllerDecorator = cls.getDecorator("Controller");
      if (!controllerDecorator) return;

      const controllerName = cls.getName() || "UnnamedController";

      // Base path
      const basePathArg = controllerDecorator.getArguments()[0];
      const basePath = basePathArg?.getText()?.replace(/['"`]/g, "") || "";

      // Constructor dependencies
      const dependencies: string[] = [];
      const constructor = cls.getConstructors()[0];
      constructor?.getParameters().forEach(param => {
        const symbol = param.getType().getSymbol();
        if (symbol) dependencies.push(symbol.getName());
      });

      // Routes
      const routes = cls.getMethods().flatMap(method => {
        return method.getDecorators().map(dec => {
          const name = dec.getName();
          if (!["Get", "Post", "Put", "Delete", "Patch"].includes(name)) return null;

          const arg = dec.getArguments()[0];
          const path = arg?.getText()?.replace(/['"`]/g, "") || "";

          return {
            method: name.toUpperCase(),
            path,
            handlerName: method.getName(),
          };
        }).filter(Boolean) as any[];
      });

      controllers.push({
        name: controllerName,
        basePath,
        routes,
        dependencies,
      });
    });
  });

  return controllers;
}
