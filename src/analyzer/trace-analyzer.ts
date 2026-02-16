import { TraceResult, TraceStep } from "../types/analysis-result";

export function traceRoute(
  route: string,
  analysis: {
    controllers: any[];
    dependencies: any[];
    serviceCalls: any[];
    databaseUsage: any[];
  }
): TraceResult | null {

  const [method, path] = route.split(" ");

  // 1️⃣ Find matching controller + handler
  const controller = analysis.controllers.find(ctrl =>
    ctrl.routes.some(
      (r: any) =>
        r.method === method &&
        `/${ctrl.basePath}/${r.path}`.replace(/\/+/g, "/") === path
    )
  );

  if (!controller) return null;

  const handler = controller.routes.find(
    (r: any) =>
      r.method === method &&
      `/${controller.basePath}/${r.path}`.replace(/\/+/g, "/") === path
  );

  if (!handler) return null;

  const steps: TraceStep[] = [];

  // Controller step
  steps.push({
    type: "controller",
    name: `${controller.name}.${handler.handlerName}()`,
  });

  // 2️⃣ Controller → Service
  let currentServices: string[] = controller.dependencies;

  currentServices.forEach((service: string) => {
    steps.push({
      type: "service",
      name: service,
    });
  });

  // 3️⃣ Service → Service calls
  currentServices.forEach((service: string) => {
    const calls = analysis.serviceCalls.find(
      (s: any) => s.service === service
    );

    calls?.calls.forEach((call: string) => {
      steps.push({
        type: "service",
        name: call,
      });
    });
  });

  // 4️⃣ DB operations
  analysis.databaseUsage.forEach((db: any) => {
    if (currentServices.includes(db.service)) {
      db.operations.forEach((op: string) => {
        steps.push({
          type: "database",
          name: op,
        });
      });
    }
  });

  return {
    route,
    steps,
  };
}
