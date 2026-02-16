import { Project } from "ts-morph";

export function analyzeModules(project: Project) {
  const modules: string[] = [];

  project.getSourceFiles().forEach(file => {
    file.getClasses().forEach(cls => {
      const hasModuleDecorator = cls.getDecorator("Module");
      if (hasModuleDecorator) {
        modules.push(cls.getName() || "UnnamedModule");
      }
    });
  });

  return modules;
}
