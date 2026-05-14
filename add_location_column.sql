-- ============================================================
-- Migración: añadir columnas location, lat y lng
-- Ejecutar en Supabase → SQL Editor
-- ============================================================

ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS location text;
ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS lat float;
ALTER TABLE tournaments ADD COLUMN IF NOT EXISTS lng float;

-- Verificar
SELECT id, name, location, lat, lng FROM tournaments LIMIT 5;
