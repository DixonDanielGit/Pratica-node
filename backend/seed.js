import db from "./db.js";

const insertarUsuario = db.prepare(`
  INSERT OR IGNORE INTO users (name, email, role, state, createdAt)
  VALUES (?, ?, ?, ?, ?)
`);

const usuarioInicial = {
    name: "Pedro Gómez",
    email: "pedro@ejemplo.com",
    role: "user",
    state: true,
    createdAt: "2026-03-10T09:00:00Z",
};

insertarUsuario.run(
    usuarioInicial.name,
    usuarioInicial.email,
    usuarioInicial.role,
    usuarioInicial.state ? 1 : 0,
    usuarioInicial.createdAt,
);

console.log("Seed listo");
