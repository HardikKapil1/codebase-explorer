import { Project } from "ts-morph";


export function analyzeServices(project: Project) {
  const services: string[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const hasInjectableDecorator = cls.getDecorator("Injectable");
      if (hasInjectableDecorator) {
        services.push(cls.getName() || "UnnamedService");
      }
    });
  });

  return services;
}
