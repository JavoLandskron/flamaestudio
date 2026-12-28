-- Registro de participantes del juego "Qué hicieron contigo" (base D1: flama-juego-mapocho)
CREATE TABLE IF NOT EXISTS participantes (
  id TEXT PRIMARY KEY, nombre TEXT NOT NULL,
  dias INTEGER NOT NULL DEFAULT 0, etapas INTEGER NOT NULL DEFAULT 0, puntos INTEGER NOT NULL DEFAULT 0,
  creado TEXT NOT NULL DEFAULT (datetime('now')), visto TEXT NOT NULL DEFAULT (datetime('now')));
