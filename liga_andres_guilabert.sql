-- ============================================================
-- XXXVIII LIGA ANDRES GUILABERT - Club de Tenis Asprillas Elche
-- Importar torneos de tipo LIGA en TorneoPro
--
-- INSTRUCCIONES:
--   1. Ve a Supabase → SQL Editor
--   2. Pega este script y ejecútalo
--   3. Contraseña admin de todos los torneos: liga2024
--      (cámbiala después en cada torneo desde la app)
-- ============================================================

INSERT INTO tournaments (name, sport, state) VALUES

-- GRUPO 1
('GRUPO 1 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "SILVESTRE SEGARRA, ADRIAN CALVIN, ANGEL SEGARRA, VICTOR AGULLO, ALEXANDRE SEMPERE, DANI MCEVOY, AITOR POMARES"
}'::jsonb),

-- GRUPO 1.1
('GRUPO 1,1 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "ANDRES OLIVER, RUBEN IRLES, GABRIEL RUIZ, SERGI SANCHEZ COLL, FRAN IRUELA, PABLO RUIZ, JOSE MONJE, SERGIO MARTINEZ"
}'::jsonb),

-- GRUPO 1.2
('GRUPO 1,2 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "ALEJO COVES, MARCO DO SANTOS, J. CARLOS CORTIJO, MANUEL MARTINEZ, ROBERTO GARCIA, DAVID ROCA, PEDRO TAPIADOR, SANCHO DE GRADO"
}'::jsonb),

-- GRUPO 1.3
('GRUPO 1,3 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "VICENTE MACIA, ANGEL QUILES, JUAN A. MARTINEZ, MANUEL TORRES, FLOREN RUIZ, CARLOS LOZANO, GONZALO SORIA, GEORGES BASSUL"
}'::jsonb),

-- GRUPO 1.4
('GRUPO 1,4 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "ILU BELEN, JUANMA NAVARRO, ADRIAN ORIHUELA, MANUEL MURCIA, DANI CARRASCO, MARIANO ALFARO, ALBERT CARRASCO, MIGUEL A. JAEN"
}'::jsonb),

-- GRUPO 2
('GRUPO 2 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "SANTIAGO LOPEZ, MARC TORTOSA, ISMAEL PEREZ, JOSE M. ESPINOSA, EMILIO VICEDO, DANIEL COVES, IVAN SALAZAR"
}'::jsonb),

-- GRUPO 2.1
('GRUPO 2,1 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "SAMUEL GOMES, MIGUEL EGEA, PASCUAL VIZCAINO, ZHENNING PENG, EMILIANO MORETTI, JOSE MOLINA"
}'::jsonb),

-- GRUPO 2.2
('GRUPO 2,2 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "JUAN RUIZ, IKER LIZA, ONOFREI RAZVVAN, DANIEL POVEDA, MANUEL RUIZ, ANTONIO LOPEZ, PABLO MARTINEZ"
}'::jsonb),

-- GRUPO 2.3
('GRUPO 2,3 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "GREGORY SEITZ, JAVIER MARIN, PASCUAL REBOLLO, CARLOS FLORES, RAFA CARTAGENA, FERNANDO VIDAL, JUAN JOSE VALERO"
}'::jsonb),

-- GRUPO 3
('GRUPO 3 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "MARIO PEREZ, RUBEN GONZALBO, PEPE PLAZA, DAVID SORIANO, ROBERT MARCHAND, DANI ABASOLO, ANTONIO ANDREU"
}'::jsonb),

-- GRUPO 3.1
('GRUPO 3,1 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "NANA PIESIE, PABLO ABRIL, DARIO MONTERO, GUIOMAR GOMEZ, ABEL SAEZ, LUIS LUCAS, ROBERT WDOWCZYK, FRANCISCO DURA"
}'::jsonb),

-- GRUPO 3.2
('GRUPO 3,2 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "GLORIA ALBALADEJO, TONI HU, JORGE JORDAN, SERGIO AGULLO, RODRIGO GARCIA, DAVID PEREZ, ANA ANTON"
}'::jsonb),

-- GRUPO 4
('GRUPO 4 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "ALEJANDRO MARCO, CARLOS BROTONS, MERCHE TORMO, MARI LUZ ARACIL, JUAN E. GONZALEZ, ANTONIO REQUENA, DAVID HOHAN, RYAN ZEKE"
}'::jsonb),

-- GRUPO 4.1
('GRUPO 4,1 - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "MARTA ALARCON, DAVID SOLER, JUAN A. MARTIN, MANOLO RODRIGUEZ, ANA BELTRAN, NURIA VICENTE, VICENTE MONTESINOS, RAFA NAVARRO"
}'::jsonb),

-- GRUPO INICIACIÓN
('INICIACION - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "TABITA HOGAN, INMA MUNOZ-ZAFRILLA, MJOSE RODRIGUEZ, MIRIAM VALERO, TANIA"
}'::jsonb),

-- GRUPO G NIÑOS (COMPETICIÓN)
('G NINOS COMP - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "PAU SAEZ, MILANA VASYLENKOVA, MAXIMO MARTINEZ, MARC RODENAS, JOSE MATEU, ANA PEREZ BELT, ALEJANDRO MNEZ ZAF, JULIA CABRERA"
}'::jsonb),

-- GRUPO G NIÑOS MT
('G NINOS MT - XXXVIII Liga AG', 'tenis', '{
  "format": "liga",
  "mode": "individual",
  "adminPassword": "liga2024",
  "input": "LEO MARTINEZ, ELENA HERNANDEZ, MARCO PASTOR, HUGO POMARES, DIEGO SEGARRA"
}'::jsonb);

-- ============================================================
-- Verificar inserción
-- ============================================================
SELECT id, name, created_at
FROM tournaments
WHERE name LIKE '%Liga AG%'
ORDER BY name;
