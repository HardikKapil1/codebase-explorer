# Codebase Explorer & Debugging Toolkit

A CLI tool to **statically analyze NestJS codebases** and trace
**HTTP request → controller → service → database** flows.

Built to help developers understand large backend systems faster
and debug issues with confidence — without running the application.

---

## 🚀 Features

- Analyze NestJS modules, controllers, and services
- Extract controller routes and injected dependencies
- Build service → service call graphs
- Detect database mutation points (TypeORM-style)
- Trace a route end-to-end using a simple CLI command

---

## 🧠 Why This Project

Understanding large backend codebases and finding the **root cause of bugs**
is hard — especially in modular NestJS systems.

This tool provides **static visibility** into:
- Execution flow
- Dependency chains
- Data mutation points

It was built to improve debugging confidence and architectural understanding.

---

## 📦 Usage

### Analyze a NestJS project
```bash
npx ts-node src/cli.ts <path-to-nest-project>
