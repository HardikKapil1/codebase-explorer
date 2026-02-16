export type RouteInfo = {
  method: string;
  path: string;
  handlerName: string;
};

export type ControllerInfo = {
  name: string;
  basePath: string;
  routes: RouteInfo[];
  dependencies: string[];
};

export type ServiceInfo = {
  name: string;
  dependencies: string[];
};

export type ModuleInfo = {
  name: string;
  controllers: string[];
  providers: string[];
};

export type AnalysisResult = {
  controllers: ControllerInfo[];
  services: ServiceInfo[];
  modules: ModuleInfo[];
};

export type TraceStep = {
  type: "controller" | "service" | "database";
  name: string;
  detail?: string;
};

export type TraceResult = {
  route: string;
  steps: TraceStep[];
};

