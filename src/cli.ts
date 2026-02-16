import { loadProject } from "./analyzer/project-loader";
import { analyzeModules } from "./analyzer/module-analyzer";
import { analyzeControllers } from "./analyzer/controller-analyzer";
import { analyzeServices } from "./analyzer/service-analyzer";
import { analyzeDependencies } from "./analyzer/dependency-analyzer";
import { analyzeServiceCalls } from "./analyzer/service-call-analyzer";
import { analyzeDatabaseUsage } from "./analyzer/db-analyzer";
import { traceRoute } from "./analyzer/trace-analyzer";


const projectPath = process.argv[2];

if (!projectPath) {
  console.error("Please provide project path");
  process.exit(1);
}

const command = process.argv[3];
const traceInput = process.argv[4];


const project = loadProject(projectPath);

const result = {
  modules: analyzeModules(project),
  controllers: analyzeControllers(project),
  services: analyzeServices(project),
  dependencies: analyzeDependencies(project),
  serviceCalls: analyzeServiceCalls(project),
  databaseUsage: analyzeDatabaseUsage(project),
};

console.log("\nANALYSIS RESULT:");
console.log(JSON.stringify(result, null, 2));



if (command === "trace" && traceInput) {
  const trace = traceRoute(traceInput, {
    controllers: result.controllers,
    dependencies: result.dependencies,
    serviceCalls: result.serviceCalls,
    databaseUsage: result.databaseUsage,
  });

  console.log("\nTRACE RESULT:");

  if (!trace) {
    console.log("No matching route found.");
  } else {
    trace.steps.forEach((step, index) => {
      if (step.type === "controller") {
        console.log(`${index + 1}. CONTROLLER → ${step.name}`);
      } else if (step.type === "service") {
        console.log(`${index + 1}. SERVICE → ${step.name}`);
      } else if (step.type === "database") {
        console.log(`${index + 1}. DATABASE → ${step.name}`);
      }

      if (step.detail) {
        console.log(`   ↳ HINT: ${step.detail}`);
      }
    });
  }
}
