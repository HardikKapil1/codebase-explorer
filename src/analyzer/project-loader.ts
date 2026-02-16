import { Project } from "ts-morph";
import * as fs from "fs";
import * as path from "path";

export function loadProject(projectPath: string): Project {
  const tsConfigPath = path.join(projectPath, "tsconfig.json");

  if (fs.existsSync(tsConfigPath)) {
    return new Project({
      tsConfigFilePath: tsConfigPath,
    });
  }

  // Fallback: no tsconfig.json
  return new Project({
    compilerOptions: {
      target: 99, // ESNext
      module: 1,  // CommonJS
    },
  });
}
