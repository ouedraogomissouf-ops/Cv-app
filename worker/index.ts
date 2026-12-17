import { Hono } from "hono";

const app = new Hono();

app.get("/api/health", (c) => c.json({ status: "ok", time: new Date().toISOString() }));
app.get("/api/templates", (c) =>
  c.json([{ id: "classique", name: "Classique", description: "Une colonne, lisible et sobre." }]),
);
app.notFound((c) => c.json({ error: "Route introuvable" }, 404));

export default app;
