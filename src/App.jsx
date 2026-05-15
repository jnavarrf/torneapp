import { useState, useEffect, useCallback, useRef, createContext, useContext } from "react";
import { supabase } from "./supabase";

/* ─── i18n ──────────────────────────────────────────────────── */
const LangContext = createContext("es");
const useLang = () => useContext(LangContext);

const T = {
  es: {
    appTagline: "Gestión de torneos de tenis y pádel",
    newTournament: "+ Nuevo torneo",
    previousTournaments: "Torneos anteriores",
    searchPlaceholder: "Buscar torneo por nombre...",
    results: (n) => `${n} resultado${n !== 1 ? "s" : ""}`,
    noResults: (q) => `Sin resultados para "${q}"`,
    noTournaments: "No hay torneos guardados todavía",
    loading: "Cargando torneos...",
    deleteTournament: "Eliminar torneo",
    deleteConfirmMsg: (name) => `Introduce la contraseña de administrador de ${name} para eliminarlo. Esta acción no se puede deshacer.`,
    tournamentPassword: "Contraseña del torneo",
    wrongPassword: "Contraseña incorrecta",
    cancel: "Cancelar",
    delete: "Eliminar",
    back: "← Volver",
    backAll: "← Todos los torneos",
    newTournamentTitle: "🆕 Nuevo torneo",
    tournamentName: "Nombre del torneo",
    tournamentNamePlaceholder: "Copa Primavera 2025",
    sport: "Modalidad",
    tenis: "🎾 Tenis",
    padel: "🏓 Pádel",
    tournamentType: "Tipo de torneo",
    individual: "👤 Individual",
    parejas: "👥 Parejas",
    parejasHint: 'Introduce cada pareja como una entrada: "Juan & Ana, Pedro & María"',
    adminPassword: "Contraseña de administrador",
    adminPasswordPlaceholder: "Elige una contraseña para este torneo",
    adminPasswordHint: "Solo tú la conocerás. No se puede recuperar si la olvidas.",
    creating: "Creando...",
    createTournament: "Crear torneo →",
    supabaseError: "Error al crear el torneo. Comprueba la configuración de Supabase.",
    playersLabel: "Jugadores (separados por coma)",
    pairsLabel: "Parejas (separadas por coma)",
    playersPlaceholder: "Juan, Ana, Pedro, María...",
    pairsPlaceholder: "Juan & Ana, Pedro & María, Carlos & Lucía...",
    groupSize: "Jugadores/grupo",
    pairGroupSize: "Parejas/grupo",
    qualify: "Clasifican",
    player: "jugador",
    players: "jugadores",
    pair: "pareja",
    pairs: "parejas",
    perGroup: "por grupo",
    generateGroups: "🎲 Generar grupos",
    generateKO: "🏆 Cuadro final",
    previewText: (n, unit, preview) => `Con ${n} ${unit} se crearán: `,
    config: "⚙️ Configuración",
    groups: "📊 Grupos",
    bracket: "🏆 Cuadro final",
    group: "Grupo",
    matches: "partidos",
    match: "partido",
    pending: "Pendiente",
    court: "Pista",
    timePlaceholder: "10:00",
    courtPlaceholder: "Pista 1",
    scorePlaceholder: "6-4 7-5",
    standings: { pos: "#", player: "Jugador", w: "V", l: "D", gf: "GF", gc: "GC", diff: "Dif" },
    qualifyNote: (n, unit) => `Clasifican los ${n} primeros de cada grupo`,
    knockoutTitle: "🏆 Eliminación directa",
    played: (p, t) => `${p}/${t} jugados`,
    champion: "Campeón",
    byeLabel: "Sin rival (BYE)",
    byePass: "Pasa directo →",
    noGroups: "Sin grupos todavía",
    noGroupsAdmin: 'Añade jugadores y genera los grupos',
    noGroupsView: 'Activa el modo Admin para configurar el torneo',
    activateAdmin: "🔐 Activar Admin",
    viewMode: "👁 Ver",
    adminMode: "🔐 Admin",
    adminAccess: "Contraseña del torneo",
    adminAccessDesc: "Introduce la contraseña de administrador de este torneo.",
    enter: "Entrar",
    autoSaved: "Guardado automáticamente",
    saveError: "Error al guardar",
    adminActivated: "Modo administrador activado",
    date: "📅",
    sportBadge: { tenis: "🎾", padel: "🏓" },
    final: "Final",
    semis: "Semifinales",
    quarters: "Cuartos de final",
    r16: "Ronda de 16",
    r32: "Ronda de 32",
    // Liga
    format: "Formato",
    formatTorneo: "🏆 Torneo",
    formatLiga: "📋 Liga",
    formatEquipos: "👥 Equipos",
    numCategorias: "Número de categorías",
    catName: (n) => `${n}ª Categoría`,
    catShort: (n) => `${n}ª`,
    teamsTab: "👥 Equipos",
    buildTeams: "Formar equipos",
    suggestTeams: "🎲 Sugerir equipos",
    generateTeamBracket: "🏆 Cuadro de equipos",
    teamBracketTitle: "🏆 Eliminatoria por equipos",
    teamName: (n) => `Equipo ${n}`,
    teamMember: "Integrante",
    subMatchCat: (n) => `${n}ª Categoría`,
    encounterScore: "Resultado",
    manualWinner: "Decidir manualmente",
    teamTied: "Empate total — decidir manualmente",
    selectPlayer: "Seleccionar jugador...",
    noQualified: "Sin clasificados aún",
    teamBracketHint: "Genera los grupos de cada categoría antes de crear el cuadro de equipos",
    teamsIncomplete: "Faltan integrantes en algunos equipos",
    regenerateGroups: "Regenerar grupos",
    ligaHint: "Todos juegan contra todos · Ganar: 3pts · Ganar 1 set: 2pts · Participar: 1pt",
    pts: "Pts",
    pj: "PJ",
    pg: "PG",
    pp: "PP",
    sg: "SG",
    sc: "SC",
    ligaTitle: "📋 Clasificación Liga",
    generateLiga: "🎲 Generar partidos",
    noLigaMatches: "Sin partidos todavía",
    noLigaAdmin: "Añade jugadores y genera los partidos",
    winFull: "Victoria", winSet: "Ganó 1 set", loss: "Derrota",
    clubCity: "Club / Ciudad",
    clubCityPlaceholder: "ej. Club Tenis Elche, Alicante",
    filterAll: "Todos", filterActive: "En curso", filterDone: "Finalizados",
    location: "📍", filterBy: "Filtrar",
  },
  en: {
    appTagline: "Tennis & padel tournament manager",
    newTournament: "+ New tournament",
    previousTournaments: "Previous tournaments",
    searchPlaceholder: "Search tournament by name...",
    results: (n) => `${n} result${n !== 1 ? "s" : ""}`,
    noResults: (q) => `No results for "${q}"`,
    noTournaments: "No saved tournaments yet",
    loading: "Loading tournaments...",
    deleteTournament: "Delete tournament",
    deleteConfirmMsg: (name) => `Enter the admin password for ${name} to delete it. This action cannot be undone.`,
    tournamentPassword: "Tournament password",
    wrongPassword: "Wrong password",
    cancel: "Cancel",
    delete: "Delete",
    back: "← Back",
    backAll: "← All tournaments",
    newTournamentTitle: "🆕 New tournament",
    tournamentName: "Tournament name",
    tournamentNamePlaceholder: "Spring Cup 2025",
    sport: "Sport",
    tenis: "🎾 Tennis",
    padel: "🏓 Padel",
    tournamentType: "Tournament type",
    individual: "👤 Singles",
    parejas: "👥 Doubles",
    parejasHint: 'Enter each pair as one entry: "John & Anna, Pete & Mary"',
    adminPassword: "Admin password",
    adminPasswordPlaceholder: "Choose a password for this tournament",
    adminPasswordHint: "Only you will know it. Cannot be recovered if forgotten.",
    creating: "Creating...",
    createTournament: "Create tournament →",
    supabaseError: "Error creating tournament. Check your Supabase configuration.",
    playersLabel: "Players (comma separated)",
    pairsLabel: "Pairs (comma separated)",
    playersPlaceholder: "John, Anna, Pete, Mary...",
    pairsPlaceholder: "John & Anna, Pete & Mary, Carl & Lucy...",
    groupSize: "Players/group",
    pairGroupSize: "Pairs/group",
    qualify: "Advance",
    player: "player",
    players: "players",
    pair: "pair",
    pairs: "pairs",
    perGroup: "per group",
    generateGroups: "🎲 Generate groups",
    generateKO: "🏆 Bracket",
    previewText: (n, unit, preview) => `With ${n} ${unit}: `,
    config: "⚙️ Settings",
    groups: "📊 Groups",
    bracket: "🏆 Bracket",
    group: "Group",
    matches: "matches",
    match: "match",
    pending: "Pending",
    court: "Court",
    timePlaceholder: "10:00",
    courtPlaceholder: "Court 1",
    scorePlaceholder: "6-4 7-5",
    standings: { pos: "#", player: "Player", w: "W", l: "L", gf: "GF", ga: "GA", diff: "Diff" },
    qualifyNote: (n, unit) => `Top ${n} from each group advance`,
    knockoutTitle: "🏆 Knockout stage",
    played: (p, t) => `${p}/${t} played`,
    champion: "Champion",
    byeLabel: "No opponent (BYE)",
    byePass: "Advances →",
    noGroups: "No groups yet",
    noGroupsAdmin: 'Add players and generate groups',
    noGroupsView: 'Enable Admin mode to set up the tournament',
    activateAdmin: "🔐 Enable Admin",
    viewMode: "👁 View",
    adminMode: "🔐 Admin",
    adminAccess: "Tournament password",
    adminAccessDesc: "Enter the admin password for this tournament.",
    enter: "Enter",
    autoSaved: "Auto-saved",
    saveError: "Save error",
    adminActivated: "Admin mode enabled",
    date: "📅",
    sportBadge: { tenis: "🎾", padel: "🏓" },
    final: "Final",
    semis: "Semifinals",
    quarters: "Quarterfinals",
    r16: "Round of 16",
    r32: "Round of 32",
    format: "Format",
    formatTorneo: "🏆 Tournament",
    formatLiga: "📋 League",
    formatEquipos: "👥 Teams",
    numCategorias: "Number of categories",
    catName: (n) => `Category ${n}`,
    catShort: (n) => `Cat ${n}`,
    teamsTab: "👥 Teams",
    buildTeams: "Build teams",
    suggestTeams: "🎲 Auto-suggest teams",
    generateTeamBracket: "🏆 Team bracket",
    teamBracketTitle: "🏆 Team knockout",
    teamName: (n) => `Team ${n}`,
    teamMember: "Member",
    subMatchCat: (n) => `Category ${n}`,
    encounterScore: "Score",
    manualWinner: "Decide manually",
    teamTied: "Complete tie — decide manually",
    selectPlayer: "Select player...",
    noQualified: "No qualified players yet",
    teamBracketHint: "Generate groups in each category before creating the team bracket",
    teamsIncomplete: "Some teams have empty slots",
    regenerateGroups: "Regenerate groups",
    ligaHint: "Everyone plays everyone · Win: 3pts · Win 1 set: 2pts · Participate: 1pt",
    pts: "Pts", pj: "MP", pg: "W", pp: "L", sg: "SW", sc: "SL",
    ligaTitle: "📋 League Standings",
    generateLiga: "🎲 Generate matches",
    noLigaMatches: "No matches yet",
    noLigaAdmin: "Add players and generate matches",
    winFull: "Win", winSet: "Won 1 set", loss: "Loss",
    clubCity: "Club / City",
    clubCityPlaceholder: "e.g. Elche Tennis Club, Alicante",
    filterAll: "All", filterActive: "Active", filterDone: "Finished",
    location: "📍", filterBy: "Filter",
  }
};

/* ─── Liga scoring helpers ───────────────────────────────────── */
function parseSets(result) {
  // Returns { s1, s2 } — sets won by each player
  let s1 = 0, s2 = 0;
  (result || "").trim().split(/\s+/).forEach(set => {
    const [a, b] = set.split("-").map(Number);
    if (!isNaN(a) && !isNaN(b)) { if (a > b) s1++; else if (b > a) s2++; }
  });
  return { s1, s2 };
}

function ligaMatchPoints(result, isP1) {
  // 3=win, 2=win≥1set, 1=participate (0 sets)
  if (!result) return null;
  const { s1, s2 } = parseSets(result);
  if (s1 === 0 && s2 === 0) return null;
  const myS = isP1 ? s1 : s2;
  const oppS = isP1 ? s2 : s1;
  if (myS > oppS) return 3;
  if (myS > 0)    return 2;
  return 1;
}

function standingsLiga(players, matches) {
  const st = {};
  players.forEach(p => st[p] = { pts: 0, pj: 0, pg: 0, pp: 0, sf: 0, sc: 0, gf: 0, gc: 0 });
  matches.forEach(m => {
    if (!m.result) return;
    const { g1, g2, s1, s2 } = parseScore(m.result);
    if (g1 === 0 && g2 === 0) return;
    const pts1 = s1 > s2 ? 3 : s1 > 0 ? 2 : 1;
    const pts2 = s2 > s1 ? 3 : s2 > 0 ? 2 : 1;
    st[m.p1].pj++; st[m.p1].pts += pts1; st[m.p1].sf += s1; st[m.p1].sc += s2; st[m.p1].gf += g1; st[m.p1].gc += g2;
    st[m.p2].pj++; st[m.p2].pts += pts2; st[m.p2].sf += s2; st[m.p2].sc += s1; st[m.p2].gf += g2; st[m.p2].gc += g1;
    if (pts1 === 3) st[m.p1].pg++; else st[m.p1].pp++;
    if (pts2 === 3) st[m.p2].pg++; else st[m.p2].pp++;
  });
  const rows = Object.entries(st).map(([player, s]) => ({
    player, ...s, sdiff: s.sf - s.sc, gdiff: s.gf - s.gc
  }));
  rows.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    const tied = rows.filter(r => r.pts === a.pts).map(r => r.player);
    if (tied.length === 2) {
      const h1 = h2hPts(a.player, [b.player], matches);
      const h2 = h2hPts(b.player, [a.player], matches);
      if (h1 !== h2) return h2 - h1;
    }
    if (b.sdiff !== a.sdiff) return b.sdiff - a.sdiff;
    return b.gdiff - a.gdiff;
  });
  return rows;
}

function getRoundName(matchCount, lang) {
  const t = T[lang];
  if (matchCount >= 16) return t.r32;
  if (matchCount >= 8)  return t.r16;
  if (matchCount >= 4)  return t.quarters;
  if (matchCount >= 2)  return t.semis;
  return t.final;
}

/* ─── Lang Toggle Button ────────────────────────────────────── */
function LangToggle({ lang, setLang }) {
  return (
    <button
      onClick={() => setLang(l => l === "es" ? "en" : "es")}
      style={{
        position: "fixed", bottom: "24px", right: "24px", zIndex: 500,
        background: "var(--surface2)", border: "1px solid var(--border2)",
        borderRadius: "999px", padding: "8px 14px", cursor: "pointer",
        fontSize: "0.82rem", fontWeight: 700, color: "var(--text)",
        display: "flex", alignItems: "center", gap: "6px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
        transition: "all 0.18s", fontFamily: "'Outfit', sans-serif",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green-dim)"; e.currentTarget.style.color = "var(--green)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.color = "var(--text)"; }}
      title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
    >
      <span style={{ fontSize: "1rem" }}>{lang === "es" ? "🇬🇧" : "🇪🇸"}</span>
      {lang === "es" ? "EN" : "ES"}
    </button>
  );
}


/* ─── Helpers ──────────────────────────────────────────────── */
function shuffle(a) { return [...a].sort(() => Math.random() - 0.5); }

function parseScore(result) {
  // returns { g1, g2, s1, s2 } — games and sets for each player
  // Super tiebreak (either player ≥ 10): counts as a set but games NOT added to totals
  let g1 = 0, g2 = 0, s1 = 0, s2 = 0;
  (result || "").trim().split(/\s+/).forEach(set => {
    const [a, b] = set.split("-").map(Number);
    if (isNaN(a) || isNaN(b)) return;
    const isSuperTiebreak = a >= 10 || b >= 10;
    if (!isSuperTiebreak) { g1 += a; g2 += b; }
    if (a > b) s1++; else if (b > a) s2++;
  });
  return { g1, g2, s1, s2 };
}

function nextPow2(n) { return Math.pow(2, Math.ceil(Math.log2(Math.max(1, n)))); }

// Direct encounter tiebreaker: calculate mini-table points for a player vs rivals only
function h2hWins(player, rivals, matches) {
  let w = 0;
  matches.forEach(m => {
    if (!m.result) return;
    const isP1 = m.p1 === player && rivals.includes(m.p2);
    const isP2 = m.p2 === player && rivals.includes(m.p1);
    if (!isP1 && !isP2) return;
    const { g1, g2 } = parseScore(m.result);
    const myG = isP1 ? g1 : g2;
    const oppG = isP1 ? g2 : g1;
    if (myG > oppG) w++;
  });
  return w;
}

function h2hPts(player, rivals, matches) {
  // For liga point system
  let pts = 0;
  matches.forEach(m => {
    if (!m.result) return;
    const isP1 = m.p1 === player && rivals.includes(m.p2);
    const isP2 = m.p2 === player && rivals.includes(m.p1);
    if (!isP1 && !isP2) return;
    const { g1, g2, s1, s2 } = parseScore(m.result);
    if (g1 === 0 && g2 === 0) return;
    const myS = isP1 ? s1 : s2;
    const oppS = isP1 ? s2 : s1;
    if (myS > oppS) pts += 3;
    else if (myS > 0) pts += 2;
    else pts += 1;
  });
  return pts;
}

function standings(group, matches) {
  const st = {};
  group.forEach(p => st[p] = { w: 0, l: 0, sf: 0, sc: 0, gf: 0, gc: 0 });
  matches.forEach(m => {
    if (!m.result) return;
    const { g1, g2, s1, s2 } = parseScore(m.result);
    if (g1 === 0 && g2 === 0) return;
    st[m.p1].sf += s1; st[m.p1].sc += s2; st[m.p1].gf += g1; st[m.p1].gc += g2;
    st[m.p2].sf += s2; st[m.p2].sc += s1; st[m.p2].gf += g2; st[m.p2].gc += g1;
    if (s1 > s2) { st[m.p1].w++; st[m.p2].l++; }
    else         { st[m.p2].w++; st[m.p1].l++; }
  });
  const rows = Object.entries(st).map(([player, s]) => ({
    player, ...s, sdiff: s.sf - s.sc, gdiff: s.gf - s.gc
  }));
  // Sort: wins → H2H → set diff → game diff
  rows.sort((a, b) => {
    if (b.w !== a.w) return b.w - a.w;
    // H2H (only meaningful when exactly 2 tied players)
    const tied = rows.filter(r => r.w === a.w).map(r => r.player);
    if (tied.length === 2) {
      const h1 = h2hWins(a.player, [b.player], matches);
      const h2 = h2hWins(b.player, [a.player], matches);
      if (h1 !== h2) return h2 - h1;
    }
    if (b.sdiff !== a.sdiff) return b.sdiff - a.sdiff;
    return b.gdiff - a.gdiff;
  });
  return rows;
}

function getWinner(match) {
  if (!match.result) return null;
  const { s1, s2 } = parseScore(match.result);
  if (s1 === 0 && s2 === 0) return null;
  return s1 > s2 ? match.p1 : match.p2;
}

// Round-robin schedule (Berger rotation) — returns array of rounds
function roundRobinSchedule(players) {
  const sh = [...players];
  const isOdd = sh.length % 2 !== 0;
  if (isOdd) sh.push(null);
  const total = sh.length;
  const rounds = [];
  let id = 0;
  for (let r = 0; r < total - 1; r++) {
    const matches = [];
    for (let i = 0; i < total / 2; i++) {
      const p1 = sh[i], p2 = sh[total - 1 - i];
      if (p1 !== null && p2 !== null)
        matches.push({ id: id++, p1, p2, result: "", time: "", court: "" });
    }
    sh.splice(1, 0, sh.pop());
    rounds.push({ id: r, date: "", matches });
  }
  return rounds;
}

// Flatten liga rounds into a single match array for standings
function flatLigaMatches(ligaRounds) {
  return (ligaRounds || []).flatMap(r => r.matches || []);
}

// A torneo is DONE only when the KO bracket exists AND all its matches are played
function isTournamentDone(tr) {
  const st = tr.state || {};
  if (st.format === "liga") {
    const all = flatLigaMatches(st.ligaRounds || []);
    return all.length > 0 && all.every(m => m.result);
  }
  // Torneo: KO bracket must exist and all real matches must be complete
  const koMatches = (st.rounds || []).flat().filter(m => m.p1 !== "BYE" && m.p2 !== "BYE");
  return koMatches.length > 0 && koMatches.every(m => m.result);
}

function tournamentProgress(tr) {
  const st = tr.state || {};
  if (st.format === "liga") {
    const all = flatLigaMatches(st.ligaRounds || []);
    return all.length > 0 ? Math.round((all.filter(m => m.result).length / all.length) * 100) : 0;
  }
  // Torneo: combine group matches + KO matches
  const groupM = (st.matches || []).flat();
  const koM = (st.rounds || []).flat().filter(m => m.p1 !== "BYE" && m.p2 !== "BYE");
  const all = [...groupM, ...koM];
  return all.length > 0 ? Math.round((all.filter(m => m.result).length / all.length) * 100) : 0;
}

// Migrate old flat ligaMatches → single jornada (backward compat)
function migrateLigaRounds(state) {
  if (state.ligaRounds && state.ligaRounds.length > 0) return state.ligaRounds;
  if (state.ligaMatches && state.ligaMatches.length > 0) {
    // Wrap old flat matches into a single "Jornada" card
    return [{ id: 0, date: "", matches: state.ligaMatches }];
  }
  return [];
}
// Construye el bracket insertando BYEs intercalados para evitar BYE vs BYE
function buildBracketWithByes(qual) {
  const size = nextPow2(qual.length);
  const byes = size - qual.length;
  if (byes === 0) return [...qual];
  // Los primeros (N - byes) equipos juegan entre sí; los últimos byes equipos reciben un BYE
  const bracket = [...qual.slice(0, qual.length - byes)];
  for (let i = 0; i < byes; i++) {
    bracket.push(qual[qual.length - byes + i]);
    bracket.push("BYE");
  }
  return bracket;
}
function fmtDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

// Distribuye jugadores/parejas de forma equilibrada
function smartDistribute(players, groupSize) {
  const n = players.length;
  const numGroups = Math.max(1, Math.ceil(n / groupSize));
  const gs = Array.from({ length: numGroups }, () => []);
  players.forEach((p, i) => gs[i % numGroups].push(p));
  return gs;
}

// Texto de previsualización de la distribución
function groupPreviewText(n, groupSize) {
  if (n < 2) return null;
  const numGroups = Math.max(1, Math.ceil(n / groupSize));
  const base = Math.floor(n / numGroups);
  const extra = n % numGroups;
  if (extra === 0) return `${numGroups} grupo${numGroups > 1 ? "s" : ""} de ${base}`;
  const parts = [];
  if (extra > 0) parts.push(`${extra} de ${base + 1}`);
  if (numGroups - extra > 0) parts.push(`${numGroups - extra} de ${base}`);
  return `${numGroups} grupos: ${parts.join(" y ")}`;
}

/* ─── Toast ─────────────────────────────────────────────────── */
function Toast({ message, type = "success" }) {
  return (
    <div style={{
      position: "fixed", bottom: "24px", left: "50%", transform: "translateX(-50%)",
      background: type === "error" ? "var(--red)" : "var(--green)",
      color: type === "error" ? "#fff" : "#080e14",
      padding: "10px 22px", borderRadius: "999px", fontWeight: 600, fontSize: "0.85rem",
      zIndex: 2000, boxShadow: "0 4px 20px rgba(0,0,0,0.4)", animation: "fadeUp 0.3s ease",
      whiteSpace: "nowrap"
    }}>
      {type === "success" ? "✓" : "✕"} {message}
    </div>
  );
}

/* ─── Admin Password Modal ──────────────────────────────────── */
function PasswordModal({ onSuccess, onCancel, correctPassword }) {
  const lang = useLang();
  const t = T[lang];
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const inputRef = useRef();
  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 50); }, []);

  const attempt = () => {
    if (pw === correctPassword) { onSuccess(); }
    else {
      setError(true); setShaking(true); setPw("");
      setTimeout(() => setShaking(false), 500);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "24px"
    }}>
      <div className={`card fade-up${shaking ? " shake" : ""}`} style={{ width: "100%", maxWidth: "360px" }}>
        <div className="card-header">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "20px" }}>🔐</span>
            <span style={{ fontWeight: 700 }}>{t.adminAccess}</span>
          </div>
          <button className="btn btn-ghost" style={{ padding: "4px 10px", fontSize: "0.8rem" }} onClick={onCancel}>✕</button>
        </div>
        <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{t.adminAccessDesc}</p>
          <div>
            <input
              ref={inputRef} type="password" value={pw}
              placeholder={t.tournamentPassword}
              onChange={e => { setPw(e.target.value); setError(false); }}
              onKeyDown={e => e.key === "Enter" && attempt()}
              style={error ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px rgba(224,92,92,0.15)" } : {}}
            />
            {error && <p style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "6px" }}>{t.wrongPassword}</p>}
          </div>
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={attempt}>{t.enter}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── Confirm Modal ─────────────────────────────────────────── */
function ConfirmModal({ message, onConfirm, onCancel }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "24px"
    }}>
      <div className="card fade-up" style={{ width: "100%", maxWidth: "360px" }}>
        <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
          <div style={{ fontSize: "36px" }}>⚠️</div>
          <p style={{ fontSize: "0.92rem" }}>{message}</p>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onCancel}>Cancelar</button>
            <button className="btn btn-primary" style={{ flex: 1, background: "var(--red)" }} onClick={onConfirm}>Eliminar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Match Card ────────────────────────────────────────────── */
function MatchCard({ match, isAdmin, onChange, seeds = {} }) {
  const lang = useLang();
  const t = T[lang];
  const isByeMatch = match.p1 === "BYE" || match.p2 === "BYE";

  if (isByeMatch) {
    const realTeam = match.p1 === "BYE" ? match.p2 : match.p1;
    return (
      <div className="match-row" style={{ opacity: 0.55, borderLeft: "3px solid var(--text-muted)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 600, color: "var(--text)" }}>{realTeam}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>{t.byeLabel}</div>
          </div>
          <span className="badge badge-muted">{t.byePass}</span>
        </div>
      </div>
    );
  }

  const hasResult = !!match.result;
  const winner = hasResult ? getWinner(match) : null;
  return (
    <div className={`match-row${hasResult ? " has-result" : ""}`}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isAdmin ? "12px" : "0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
          <div style={{ flex: 1 }}>
            {[match.p1, match.p2].map((p, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: idx === 0 ? "4px" : "0" }}>
                <span style={{
                  fontWeight: winner === p ? 700 : 400,
                  color: winner === p ? "var(--green)" : winner && winner !== p ? "var(--text-muted)" : "var(--text)"
                }}>{p}</span>
                {seeds[p] && (
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "4px", padding: "1px 5px", fontWeight: 600, letterSpacing: "0.04em" }}>
                    {seeds[p]}
                  </span>
                )}
                {winner === p && <span style={{ fontSize: "0.7rem", color: "var(--green)" }}>●</span>}
              </div>
            ))}
          </div>
          <div style={{ textAlign: "right" }}>
            {hasResult
              ? <span className="heading-xl" style={{ fontSize: "20px", color: "var(--green)", letterSpacing: "0.06em" }}>{match.result}</span>
              : <span className="badge badge-muted">{t.pending}</span>
            }
            {(match.time || match.court) && (
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                {match.time && <span>⏰ {match.time}</span>}
                {match.time && match.court && <span style={{ margin: "0 4px" }}>·</span>}
                {match.court && <span>🎾 {t.court} {match.court}</span>}
              </div>
            )}
          </div>
        </div>
      </div>
      {isAdmin && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "8px" }}>
          <input value={match.result} placeholder={t.scorePlaceholder} onChange={e => onChange("result", e.target.value)} />
          <input value={match.time} placeholder={t.timePlaceholder} onChange={e => onChange("time", e.target.value)} />
          <input value={match.court} placeholder={t.courtPlaceholder} onChange={e => onChange("court", e.target.value)} />
        </div>
      )}
    </div>
  );
}

/* ─── Standings Table (Grupos) ──────────────────────────────── */
function StandingsTable({ st, qpg }) {
  const lang = useLang();
  const t = T[lang];
  // cols: # | Player | W | L | SF | SC | GF | GC
  return (
    <div style={{ marginTop: "16px", overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", minWidth: "480px" }}>
        <thead>
          <tr style={{ color: "var(--text-muted)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "1px solid var(--border)" }}>
            {["#", t.standings?.player || "Jugador", "V", "D", "SF", "SC", "+/-S", "JF", "JC", "+/-J"].map((h, i) => (
              <th key={h+i} style={{ textAlign: i < 2 ? "left" : "center", padding: "5px 6px", fontWeight: 600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {st.map((s, i) => (
            <tr key={s.player} style={{ borderBottom: "1px solid var(--border)", background: i < qpg ? "rgba(126,202,60,0.04)" : "transparent" }}>
              <td style={{ padding: "7px 6px", color: i < qpg ? "var(--green)" : "var(--text-muted)", fontWeight: 700 }}>{i < qpg ? "↑" : i + 1}</td>
              <td style={{ padding: "7px 6px", fontWeight: i < qpg ? 600 : 400 }}>{s.player}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--green)", fontWeight: 700 }}>{s.w}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--red)" }}>{s.l}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: s.sf > s.sc ? "var(--green)" : "var(--text-dim)" }}>{s.sf}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--text-dim)" }}>{s.sc}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", fontWeight: 700, color: s.sdiff > 0 ? "var(--green)" : s.sdiff < 0 ? "var(--red)" : "var(--text-muted)" }}>
                {s.sdiff > 0 ? "+" : ""}{s.sdiff}
              </td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: s.gf > s.gc ? "var(--green)" : "var(--text-dim)" }}>{s.gf}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--text-dim)" }}>{s.gc}</td>
              <td style={{ padding: "7px 6px", textAlign: "center", fontWeight: 700, color: s.gdiff > 0 ? "var(--green)" : s.gdiff < 0 ? "var(--red)" : "var(--text-muted)" }}>
                {s.gdiff > 0 ? "+" : ""}{s.gdiff}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "8px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <span><span style={{ color: "var(--green)" }}>↑</span> {t.qualifyNote(qpg)}</span>
        <span style={{ opacity: 0.7 }}>Desempate: H2H → SF-SC → JF-JC</span>
      </div>
    </div>
  );
}

/* ─── Liga Standings Table ──────────────────────────────────── */
function LigaStandings({ players, matches }) {
  const lang = useLang();
  const t = T[lang];
  const st = standingsLiga(players, matches);
  return (
    <div>
      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "10px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <span>🏆 {t.winFull} = <strong style={{ color: "var(--green)" }}>3 pts</strong></span>
        <span>🎾 {t.winSet} = <strong style={{ color: "var(--yellow)" }}>2 pts</strong></span>
        <span>👤 {t.loss} = <strong style={{ color: "var(--text-muted)" }}>1 pt</strong></span>
        <span style={{ opacity: 0.6 }}>Desempate: H2H → SF-SC → JF-JC</span>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", minWidth: "520px" }}>
          <thead>
            <tr style={{ color: "var(--text-muted)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "1px solid var(--border)" }}>
              {["#", t.standings?.player || "Jugador", t.pts, t.pj, t.pg, t.pp, "SF", "SC", "+/-S", "JF", "JC", "+/-J"].map((h, i) => (
                <th key={h+i} style={{ textAlign: i < 2 ? "left" : "center", padding: "5px 6px", fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {st.map((s, i) => (
              <tr key={s.player} style={{ borderBottom: "1px solid var(--border)", background: i === 0 ? "rgba(245,200,66,0.06)" : i === 1 ? "rgba(126,202,60,0.04)" : "transparent" }}>
                <td style={{ padding: "7px 6px", fontWeight: 700, color: i === 0 ? "var(--yellow)" : i === 1 ? "var(--green)" : "var(--text-muted)" }}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </td>
                <td style={{ padding: "7px 6px", fontWeight: i < 3 ? 600 : 400 }}>{s.player}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", fontWeight: 800, color: "var(--green)", fontSize: "1rem" }}>{s.pts}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--text-muted)" }}>{s.pj}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--green)" }}>{s.pg}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--red)" }}>{s.pp}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: s.sf > s.sc ? "var(--green)" : "var(--text-dim)" }}>{s.sf}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--text-dim)" }}>{s.sc}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", fontWeight: 700, color: s.sdiff > 0 ? "var(--green)" : s.sdiff < 0 ? "var(--red)" : "var(--text-muted)" }}>
                  {s.sdiff > 0 ? "+" : ""}{s.sdiff}
                </td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: s.gf > s.gc ? "var(--green)" : "var(--text-dim)" }}>{s.gf}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", color: "var(--text-dim)" }}>{s.gc}</td>
                <td style={{ padding: "7px 6px", textAlign: "center", fontWeight: 700, color: s.gdiff > 0 ? "var(--green)" : s.gdiff < 0 ? "var(--red)" : "var(--text-muted)" }}>
                  {s.gdiff > 0 ? "+" : ""}{s.gdiff}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Jornada Card ──────────────────────────────────────────── */
function JornadaCard({ round, ri, isAdmin, onUpdate, onDateChange, t }) {
  const [open, setOpen] = useState(true);
  const played = round.matches.filter(m => m.result).length;
  const total = round.matches.length;
  const lang = useLang();

  return (
    <div className="card fade-up" style={{ animationDelay: `${ri * 0.05}s` }}>
      <div className="card-header" style={{ cursor: "pointer" }} onClick={() => setOpen(p => !p)}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span className="heading-xl" style={{ fontSize: "20px", color: "var(--green)" }}>{ri + 1}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>
              {lang === "en" ? `Matchday ${ri + 1}` : `Jornada ${ri + 1}`}
            </div>
            {round.date && (
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>📅 {round.date}</div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className={`badge ${played === total && total > 0 ? "badge-green" : "badge-muted"}`}>
            {played}/{total} {t.matches}
          </span>
          <span style={{ color: "var(--text-muted)", display: "inline-block", transform: open ? "rotate(0)" : "rotate(-90deg)", transition: "transform 0.2s" }}>▼</span>
        </div>
      </div>

      {open && (
        <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {/* Date field — admin only */}
          {isAdmin && (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
              <span style={{ fontSize: "1rem", flexShrink: 0 }}>📅</span>
              <input
                value={round.date}
                placeholder={lang === "en" ? "e.g. Jan 15 – Jan 21" : "Ej. 15 ene – 21 ene"}
                onChange={e => onDateChange(e.target.value)}
                style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--text)", fontSize: "0.88rem", padding: 0 }}
                onClick={e => e.stopPropagation()}
              />
            </div>
          )}
          {round.matches.map(m => (
            <MatchCard key={m.id} match={m} isAdmin={isAdmin}
              onChange={(f, v) => onUpdate(m.id, f, v)} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Mini Map Preview ──────────────────────────────────────── */
function MiniMap({ lat, lng, label }) {
  const ref = useRef(null);
  const instance = useRef(null);

  useEffect(() => {
    if (!ref.current || !lat || !lng) return;
    const L = window.L;
    if (!L) return;

    if (instance.current) { instance.current.remove(); instance.current = null; }

    const map = L.map(ref.current, { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false }).setView([lat, lng], 14);
    instance.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OSM', maxZoom: 19
    }).addTo(map);

    const icon = L.divIcon({
      className: '',
      html: `<div style="background:#7eca3c;color:#080e14;border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 2px 8px rgba(0,0,0,0.5);border:2px solid rgba(255,255,255,0.3)">📍</div>`,
      iconSize: [32, 32], iconAnchor: [16, 16],
    });
    L.marker([lat, lng], { icon }).addTo(map).bindPopup(label || '').openPopup();

    return () => { if (instance.current) { instance.current.remove(); instance.current = null; } };
  }, [lat, lng, label]);

  return (
    <div style={{ marginTop: "8px", borderRadius: "var(--radius-sm)", overflow: "hidden", border: "1px solid var(--green-dim)", height: "160px" }}>
      <div ref={ref} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}

/* ─── Geocoding ─────────────────────────────────────────────── */
async function geocode(query) {
  if (!query.trim()) return null;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`,
      { headers: { 'Accept-Language': 'es' } }
    );
    const data = await res.json();
    if (data && data[0]) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon), display: data[0].display_name };
  } catch {}
  return null;
}

/* ─── Map View ──────────────────────────────────────────────── */
function MapView({ tournaments, onLoad }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const lang = useLang();

  useEffect(() => {
    if (!mapRef.current) return;

    // Dynamically load Leaflet
    const L = window.L;
    if (!L) return;

    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    const withCoords = tournaments.filter(tr => tr.lat && tr.lng);

    // Default center — Spain
    const defaultCenter = [40.4168, -3.7038];
    const defaultZoom = withCoords.length === 0 ? 6 : 5;

    const map = L.map(mapRef.current, { zoomControl: true }).setView(defaultCenter, defaultZoom);
    mapInstance.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = [];

    withCoords.forEach(tr => {
      const isLiga = tr.state?.format === "liga";
      const isDone = isTournamentDone(tr);

      const color = isDone ? '#4a6a82' : isLiga ? '#7eca3c' : '#f5c842';
      const emoji = tr.sport === 'padel' ? '🏓' : '🎾';

      const icon = L.divIcon({
        className: '',
        html: `<div style="
          background:${color};color:${isDone?'#fff':'#080e14'};
          border-radius:50%;width:36px;height:36px;
          display:flex;align-items:center;justify-content:center;
          font-size:16px;box-shadow:0 2px 8px rgba(0,0,0,0.5);
          border:2px solid rgba(255,255,255,0.2);cursor:pointer;
        ">${emoji}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -20],
      });

      const playerCount = (tr.state?.input || '').split(',').filter(s => s.trim()).length;
      const formatBadge = isLiga ? '📋 Liga' : '🏆 Torneo';
      const statusBadge = isDone ? '✅ Finalizado' : '🟡 En curso';

      const popup = L.popup({ maxWidth: 240, className: 'torneo-popup' }).setContent(`
        <div style="font-family:'Outfit',sans-serif;padding:4px 2px">
          <div style="font-weight:700;font-size:1rem;margin-bottom:4px">${emoji} ${tr.name}</div>
          ${tr.location ? `<div style="font-size:0.8rem;color:#4a9;margin-bottom:6px">📍 ${tr.location}</div>` : ''}
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <span style="background:rgba(126,202,60,0.15);color:#7eca3c;border:1px solid rgba(126,202,60,0.3);border-radius:999px;padding:2px 8px;font-size:0.72rem;font-weight:700">${formatBadge}</span>
            <span style="background:rgba(255,255,255,0.08);color:#aaa;border:1px solid rgba(255,255,255,0.15);border-radius:999px;padding:2px 8px;font-size:0.72rem">${statusBadge}</span>
            ${playerCount > 0 ? `<span style="background:rgba(255,255,255,0.08);color:#aaa;border:1px solid rgba(255,255,255,0.15);border-radius:999px;padding:2px 8px;font-size:0.72rem">👤 ${playerCount}</span>` : ''}
          </div>
          <button onclick="window.__openTorneo('${tr.id}')" style="
            background:#7eca3c;color:#080e14;border:none;border-radius:6px;
            padding:7px 14px;font-weight:700;font-size:0.85rem;cursor:pointer;width:100%;
            font-family:'Outfit',sans-serif;
          ">${lang === 'en' ? 'Open →' : 'Abrir →'}</button>
        </div>
      `);

      L.marker([tr.lat, tr.lng], { icon }).addTo(map).bindPopup(popup);
      bounds.push([tr.lat, tr.lng]);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }

    // Global handler for popup button
    window.__openTorneo = (id) => {
      const tr = tournaments.find(t => t.id === id);
      if (tr) onLoad(tr);
    };

    return () => {
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
      delete window.__openTorneo;
    };
  }, [tournaments]);

  // Inject popup styles
  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'torneo-popup-style';
    style.textContent = `.torneo-popup .leaflet-popup-content-wrapper{background:#13202f;color:#e8f4f8;border:1px solid #1e3448;border-radius:10px;box-shadow:0 8px 32px rgba(0,0,0,0.5)}.torneo-popup .leaflet-popup-tip{background:#13202f}.torneo-popup .leaflet-popup-close-button{color:#7a9bb5!important;font-size:1.1rem!important}`;
    if (!document.getElementById('torneo-popup-style')) document.head.appendChild(style);
    return () => document.getElementById('torneo-popup-style')?.remove();
  }, []);

  const withCoords = tournaments.filter(tr => tr.lat && tr.lng);

  return (
    <div style={{ position: "relative" }}>
      <div ref={mapRef} style={{ width: "100%", height: "480px", borderRadius: "var(--radius)", overflow: "hidden", border: "1px solid var(--border)" }} />
      {withCoords.length === 0 && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(8,14,20,0.85)", borderRadius: "var(--radius)", color: "var(--text-muted)", gap: "12px", pointerEvents: "none" }}>
          <div style={{ fontSize: "40px", opacity: 0.4 }}>🗺</div>
          <div style={{ fontWeight: 600 }}>{lang === "en" ? "No tournaments with location yet" : "Ningún torneo tiene ubicación todavía"}</div>
          <div style={{ fontSize: "0.82rem" }}>{lang === "en" ? "Add a Club/City when creating tournaments" : "Añade Club/Ciudad al crear torneos"}</div>
        </div>
      )}
      {withCoords.length > 0 && (
        <div style={{ position: "absolute", bottom: "12px", left: "12px", zIndex: 500, display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[["🟡 En curso", "#f5c842"], ["🟢 Liga activa", "#7eca3c"], ["⚫ Finalizado", "#4a6a82"]].map(([label]) => (
            <span key={label} style={{ background: "rgba(8,14,20,0.85)", border: "1px solid var(--border)", borderRadius: "999px", padding: "3px 10px", fontSize: "0.72rem", color: "var(--text-muted)", backdropFilter: "blur(4px)" }}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}


/* ─── Cat Prelim Helpers ────────────────────────────────────── */

const CAT_TARGET = 4; // target qualifiers per category for team formation

function getAllQualifiedCat(cat) {
  const { groups = [], matches = [], qpg = 1 } = cat;
  const result = [];
  groups.forEach((g, gi) => {
    const st = standings(g, matches[gi] || []);
    for (let p = 0; p < qpg && p < st.length; p++) {
      result.push({ player: st[p].player, groupIdx: gi, position: p, ...st[p] });
    }
  });
  return result;
}

function generateCatPrelimRound(qualifiedWithSrc, target) {
  const n = qualifiedWithSrc.length;
  if (n <= target) return null;

  // Sort globally: wins desc → set diff → game diff
  const sorted = [...qualifiedWithSrc].sort((a, b) =>
    b.w - a.w || b.sdiff - a.sdiff || b.gdiff - a.gdiff
  );

  // byes formula: byes = 2*target - n (ensures one round reduces to target)
  const byes = Math.max(0, 2 * target - n);
  const byePlayers = sorted.slice(0, byes);
  const toPlay = sorted.slice(byes);

  const firsts = toPlay.filter(p => p.position === 0);
  const others = toPlay.filter(p => p.position !== 0);

  let id = 0;
  const matches = [];

  if (firsts.length > 0 && others.length > 0) {
    // Rotate others to avoid same-group matchups
    let bestRot = 1;
    for (let rot = 1; rot < others.length; rot++) {
      const rotated = [...others.slice(rot), ...others.slice(0, rot)];
      if (firsts.every((f, i) => !rotated[i] || rotated[i].groupIdx !== f.groupIdx)) {
        bestRot = rot; break;
      }
    }
    const rotOthers = [...others.slice(bestRot), ...others.slice(0, bestRot)];
    firsts.forEach((f, i) => {
      const opp = rotOthers[i];
      if (!opp) return;
      matches.push({ id: id++, p1: f.player, p2: opp.player, result: '', time: '', court: '', p1Src: { groupIdx: f.groupIdx, position: f.position }, p2Src: { groupIdx: opp.groupIdx, position: opp.position } });
    });
    const remaining = rotOthers.slice(firsts.length);
    for (let i = 0; i < remaining.length - 1; i += 2) {
      matches.push({ id: id++, p1: remaining[i].player, p2: remaining[i+1].player, result: '', time: '', court: '', p1Src: { groupIdx: remaining[i].groupIdx, position: remaining[i].position }, p2Src: { groupIdx: remaining[i+1].groupIdx, position: remaining[i+1].position } });
    }
  } else {
    for (let i = 0; i < toPlay.length - 1; i += 2) {
      matches.push({ id: id++, p1: toPlay[i].player, p2: toPlay[i+1].player, result: '', time: '', court: '', p1Src: { groupIdx: toPlay[i].groupIdx, position: toPlay[i].position }, p2Src: { groupIdx: toPlay[i+1].groupIdx, position: toPlay[i+1].position } });
    }
  }

  byePlayers.forEach(p => {
    matches.push({ id: id++, p1: p.player, p2: 'BYE', result: 'BYE', isBye: true, p1Src: { groupIdx: p.groupIdx, position: p.position } });
  });

  return matches;
}

function getRoundWinners(roundMatches, allQualSrc) {
  return roundMatches.flatMap(m => {
    if (m.isBye || m.p2 === 'BYE') {
      const src = allQualSrc.find(q => q.player === m.p1) || {};
      return [{ player: m.p1, groupIdx: m.p1Src?.groupIdx ?? 0, position: m.p1Src?.position ?? 0, w: src.w ?? 0, sdiff: src.sdiff ?? 0, gdiff: src.gdiff ?? 0 }];
    }
    const { s1, s2 } = parseScore(m.result);
    if (s1 === 0 && s2 === 0) return [];
    const winner = s1 > s2
      ? { player: m.p1, src: m.p1Src }
      : { player: m.p2, src: m.p2Src };
    const srcInfo = allQualSrc.find(q => q.player === winner.player) || {};
    return [{ player: winner.player, groupIdx: winner.src?.groupIdx ?? 0, position: winner.src?.position ?? 0, w: srcInfo.w ?? 0, sdiff: srcInfo.sdiff ?? 0, gdiff: srcInfo.gdiff ?? 0 }];
  });
}

function getCatFinalFour(cat) {
  const { catKORounds = [] } = cat;
  const allQual = getAllQualifiedCat(cat);
  if (catKORounds.length === 0) return allQual.slice(0, CAT_TARGET);
  const lastRound = catKORounds[catKORounds.length - 1];
  return getRoundWinners(lastRound, allQual);
}

function isCatReadyForTeams(cat) {
  const allQual = getAllQualifiedCat(cat);
  if (allQual.length === 0) return false;
  const { catKORounds = [] } = cat;
  if (allQual.length <= CAT_TARGET && catKORounds.length === 0) return true;
  if (catKORounds.length === 0) return false;
  const lastRound = catKORounds[catKORounds.length - 1];
  const allDone = lastRound.every(m => m.isBye || m.result);
  const winners = getRoundWinners(lastRound, allQual);
  return allDone && winners.length <= CAT_TARGET;
}

function formTeamsRandom(finalFourPerCat) {
  const shuffled = finalFourPerCat.map(players => shuffle([...players]));
  const numTeams = Math.min(...shuffled.map(a => a.length));
  return Array.from({ length: numTeams }, (_, i) => ({
    id: i + 1,
    name: `Equipo ${i + 1}`,
    members: shuffled.map(arr => arr[i]?.player || ''),
    memberSources: shuffled.map(arr => arr[i] ? { groupIdx: arr[i].groupIdx, position: arr[i].position } : null),
  }));
}

/* ─── Equipos Helpers ──────────────────────────────────────── */

function getQualifiedEquipos(cat) {
  const { groups = [], matches = [], qpg = 1 } = cat;
  const result = [];
  groups.forEach((g, gi) => {
    const st = standings(g, matches[gi] || []);
    for (let p = 0; p < qpg && p < st.length; p++) {
      result.push({ player: st[p].player, groupIdx: gi, position: p, ...st[p] });
    }
  });
  return result;
}

function getBestThirdsEquipos(cat, needed) {
  const { groups = [], matches = [], qpg = 1 } = cat;
  const thirds = [];
  groups.forEach((g, gi) => {
    const st = standings(g, matches[gi] || []);
    if (st[qpg]) thirds.push({ player: st[qpg].player, groupIdx: gi, position: qpg, ...st[qpg] });
  });
  thirds.sort((a, b) => b.w - a.w || b.sdiff - a.sdiff || b.gdiff - a.gdiff);
  return thirds.slice(0, needed);
}

function suggestTeamsAuto(categories, numTeams) {
  const perCat = categories.map(cat => {
    const qual = getQualifiedEquipos(cat);
    if (qual.length < numTeams) {
      const thirds = getBestThirdsEquipos(cat, numTeams - qual.length);
      qual.push(...thirds);
    }
    return qual.slice(0, numTeams);
  });
  return Array.from({ length: numTeams }, (_, i) => ({
    id: i + 1,
    name: `Equipo ${i + 1}`,
    members: categories.map((_, ci) => perCat[ci][i]?.player || ""),
    memberSources: categories.map((_, ci) => perCat[ci][i]
      ? { groupIdx: perCat[ci][i].groupIdx, position: perCat[ci][i].position } : null),
  }));
}

function teamEncounterResult(encounter) {
  if (encounter.byeWinner !== undefined && encounter.byeWinner !== null)
    return { winner: 0, bye: true };
  const subs = encounter.subMatches || [];
  let w1 = 0, w2 = 0, s1 = 0, s2 = 0, g1 = 0, g2 = 0, played = 0;
  subs.forEach(sm => {
    if (!sm.result) return;
    played++;
    const sc = parseScore(sm.result);
    if (sc.s1 > sc.s2) w1++; else if (sc.s2 > sc.s1) w2++;
    s1 += sc.s1; s2 += sc.s2; g1 += sc.g1; g2 += sc.g2;
  });
  if (encounter.manualWinner !== null && encounter.manualWinner !== undefined)
    return { winner: encounter.manualWinner, manual: true, w1, w2, s1, s2, g1, g2, played };
  if (played === 0) return { winner: null, w1, w2, s1, s2, g1, g2, played };
  if (w1 > w2) return { winner: 0, w1, w2, s1, s2, g1, g2, played };
  if (w2 > w1) return { winner: 1, w1, w2, s1, s2, g1, g2, played };
  if (s1 > s2) return { winner: 0, w1, w2, s1, s2, g1, g2, played };
  if (s2 > s1) return { winner: 1, w1, w2, s1, s2, g1, g2, played };
  if (g1 > g2) return { winner: 0, w1, w2, s1, s2, g1, g2, played };
  if (g2 > g1) return { winner: 1, w1, w2, s1, s2, g1, g2, played };
  return { winner: null, tied: true, w1, w2, s1, s2, g1, g2, played };
}

function buildTeamBracketRound(teams) {
  return teams.reduce((acc, _, i, arr) => {
    if (i % 2 !== 0) return acc;
    const t1 = arr[i], t2 = arr[i + 1];
    acc.push({
      id: i / 2,
      team1Idx: i,
      team2Idx: t2 ? i + 1 : null,
      subMatches: t2 ? (t1.members || []).map((p1, ci) => ({
        catIdx: ci, p1: p1 || "TBD", p2: t2.members[ci] || "TBD",
        result: "", time: "", court: "",
      })) : [],
      manualWinner: null,
      byeWinner: t2 ? undefined : 0,
    });
    return acc;
  }, []);
}

/* ─── CategoryPanel (Equipos) ──────────────────────────────── */
function CategoryPanel({ cat, catIdx, catName, isAdmin, onGenerate, onUpdate, onGenerateRound, onUpdateRound, t }) {
  const lang = useLang();
  const players = (cat.input || "").split(",").map(s => s.trim()).filter(Boolean);
  const [expanded, setExpanded] = useState({});

  const allQual = getAllQualifiedCat(cat);
  const catKORounds = cat.catKORounds || [];
  const needsRound = allQual.length > CAT_TARGET;
  const lastRound = catKORounds[catKORounds.length - 1] || [];
  const lastRoundDone = lastRound.length > 0 && lastRound.every(m => m.isBye || (m.result && m.result !== ''));
  const finalFour = getCatFinalFour(cat);
  const isReady = isCatReadyForTeams(cat);

  // Can generate next round if last round done and still > target
  const canGenNextRound = isAdmin && lastRoundDone && finalFour.length > CAT_TARGET && allQual.length > CAT_TARGET;
  const canGenFirstRound = isAdmin && needsRound && catKORounds.length === 0 && allQual.length > 0;

  const groupsGenerated = (cat.groups || []).length > 0;
  const [configOpen, setConfigOpen] = useState(!groupsGenerated);

  const posLabel = (src) => src ? `${src.position + 1}º${String.fromCharCode(65 + src.groupIdx)}` : '';

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

      {/* ① Prelim alert — ALWAYS FIRST */}
      {allQual.length > 0 && (
        isReady ? (
          <div style={{ background: "var(--green-glow)", border: "1px solid rgba(126,202,60,0.3)", borderRadius: "var(--radius-sm)", padding: "10px 14px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "1rem" }}>✅</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--green)" }}>
                {lang === "en" ? "4 qualified for teams:" : "4 clasificados para equipos:"}
              </div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "4px" }}>
                {finalFour.map((p, i) => (
                  <span key={i} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "999px", padding: "2px 8px", fontSize: "0.78rem", color: "var(--text)" }}>
                    {p.player} <span style={{ color: "var(--text-muted)", fontSize: "0.65rem" }}>[{posLabel({ groupIdx: p.groupIdx, position: p.position })}]</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : needsRound ? (
          <div style={{ background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.3)", borderRadius: "var(--radius-sm)", padding: "10px 14px", display: "flex", alignItems: "center", gap: "10px" }}>
            <span>⚠️</span>
            <span style={{ fontSize: "0.82rem", color: "var(--yellow)", flex: 1 }}>
              {lang === "en"
                ? `${allQual.length} qualified — prelim round needed to reach 4`
                : `${allQual.length} clasificados — ronda previa para llegar a 4`}
            </span>
            {canGenFirstRound && (
              <button className="btn btn-secondary" style={{ padding: "5px 12px", fontSize: "0.8rem", flexShrink: 0 }}
                onClick={() => onGenerateRound(catIdx)}>
                {lang === "en" ? "Generate prelim" : "Generar ronda previa"}
              </button>
            )}
          </div>
        ) : null
      )}

      {/* ② Config — collapsible once groups are generated */}
      {isAdmin && (
        <div className="card">
          <div className="card-header" style={{ cursor: groupsGenerated ? "pointer" : "default" }}
            onClick={() => groupsGenerated && setConfigOpen(p => !p)}>
            <span style={{ fontWeight: 700, fontSize: "0.88rem" }}>⚙️ {catName}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {players.length > 0 && !configOpen && (
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{players.length} {t.players}</span>
              )}
              {groupsGenerated && (
                <span style={{ color: "var(--text-muted)", transform: configOpen ? "rotate(0)" : "rotate(-90deg)", transition: "transform 0.2s" }}>▼</span>
              )}
            </div>
          </div>
          {configOpen && (
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                  {cat.mode === "parejas" ? t.pairsLabel : t.playersLabel}
                </label>
                <textarea value={cat.input || ""} rows={2} style={{ resize: "vertical" }}
                  placeholder={t.playersPlaceholder}
                  onChange={e => onUpdate(catIdx, { input: e.target.value })} />
                {players.length > 0 && (
                  <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap", gap: "4px" }}>
                    {players.map((p, i) => (
                      <span key={i} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "999px", padding: "2px 8px", fontSize: "0.75rem", color: "var(--text-dim)" }}>{p}</span>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: "120px" }}>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "5px" }}>{t.groupSize}</label>
                  <select value={cat.groupSize || 3} onChange={e => onUpdate(catIdx, { groupSize: +e.target.value })}>
                    {[2,3,4,5].map(n => <option key={n} value={n}>{n} {t.perGroup}</option>)}
                  </select>
                </div>
                <div style={{ flex: 1, minWidth: "120px" }}>
                  <label style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "5px" }}>{t.qualify}</label>
                  <select value={cat.qpg || 1} onChange={e => onUpdate(catIdx, { qpg: +e.target.value })}>
                    {[1,2,3].map(n => <option key={n} value={n}>{n} {t.player}</option>)}
                  </select>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end" }}>
                  <button className="btn btn-primary" disabled={players.length < 2}
                    onClick={() => { onGenerate(catIdx); setConfigOpen(false); }}>{t.generateGroups}</button>
                </div>
              </div>
              {players.length >= 2 && cat.groupSize && (
                (() => {
                  const preview = groupPreviewText(players.length, cat.groupSize || 3);
                  return preview ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "8px 12px" }}>
                      <span>📊</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>
                        {t.previewText(players.length, t.players)}<strong style={{ color: "var(--green)" }}>{preview}</strong>
                      </span>
                    </div>
                  ) : null;
                })()
              )}
            </div>
          )}
        </div>
      )}

      {/* ③ Groups */}
      {(cat.groups || []).map((g, gi) => {
        const st = standings(g, (cat.matches || [])[gi] || []);
        const played = ((cat.matches || [])[gi] || []).filter(m => m.result).length;
        const total = ((cat.matches || [])[gi] || []).length;
        const isOpen = expanded[gi] !== false;
        return (
          <div className="card" key={gi}>
            <div className="card-header" style={{ cursor: "pointer" }}
              onClick={() => setExpanded(p => ({ ...p, [gi]: !isOpen }))}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="heading-xl" style={{ fontSize: "20px", color: "var(--green)" }}>{String.fromCharCode(65 + gi)}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t.group} {String.fromCharCode(65 + gi)}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{g.join(" · ")}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className={`badge ${played === total && total > 0 ? "badge-green" : "badge-muted"}`}>{played}/{total} {t.matches}</span>
                <span style={{ color: "var(--text-muted)", transform: isOpen ? "rotate(0)" : "rotate(-90deg)", transition: "transform 0.2s" }}>▼</span>
              </div>
            </div>
            {isOpen && (
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {((cat.matches || [])[gi] || []).map(m => (
                  <MatchCard key={m.id} match={m} isAdmin={isAdmin}
                    onChange={(f, v) => onUpdate(catIdx, null, gi, m.id, f, v)} />
                ))}
                <hr className="divider" style={{ margin: "4px 0" }} />
                <StandingsTable st={st} qpg={cat.qpg || 1} />
              </div>
            )}
          </div>
        );
      })}

      {(cat.groups || []).length === 0 && (
        <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>
          <div style={{ fontSize: "36px", opacity: 0.3, marginBottom: "10px" }}>👥</div>
          <div style={{ fontSize: "0.85rem" }}>{isAdmin ? t.noGroupsAdmin : t.noGroupsView}</div>
        </div>
      )}

      {/* Prelim KO rounds */}
      {(catKORounds).map((round, ri) => (
            <div className="card" key={ri}>
              <div className="card-header">
                <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--green)" }}>
                  {lang === "en" ? `Prelim Round ${ri + 1}` : `Ronda previa ${ri + 1}`}
                </span>
                <span className={`badge ${lastRoundDone && ri === catKORounds.length - 1 ? "badge-green" : "badge-muted"}`}>
                  {round.filter(m => !m.isBye && m.result).length}/{round.filter(m => !m.isBye).length} {t.matches}
                </span>
              </div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {round.map(m => {
                  if (m.isBye || m.p2 === "BYE") {
                    return (
                      <div key={m.id} className="match-row" style={{ opacity: 0.6, borderLeft: "3px solid var(--text-muted)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <span style={{ fontWeight: 600 }}>{m.p1}</span>
                            <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginLeft: "6px" }}>[{posLabel(m.p1Src)}]</span>
                          </div>
                          <span className="badge badge-muted">{lang === "en" ? "Advances →" : "Pasa directo →"}</span>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={m.id} className={`match-row${m.result ? " has-result" : ""}`}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isAdmin ? "8px" : 0 }}>
                        <div style={{ flex: 1 }}>
                          {[{p: m.p1, src: m.p1Src}, {p: m.p2, src: m.p2Src}].map(({p, src}, pi) => {
                            const sc = m.result ? parseScore(m.result) : null;
                            const winner = sc ? (sc.s1 > sc.s2 ? 0 : 1) : null;
                            return (
                              <div key={pi} style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: pi === 0 ? "3px" : 0 }}>
                                <span style={{ fontWeight: winner === pi ? 700 : 400, color: winner === pi ? "var(--green)" : winner !== null && winner !== pi ? "var(--text-muted)" : "var(--text)", fontSize: "0.9rem" }}>{p}</span>
                                <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "3px", padding: "1px 4px" }}>[{posLabel(src)}]</span>
                                {winner === pi && <span style={{ fontSize: "0.65rem", color: "var(--green)" }}>●</span>}
                              </div>
                            );
                          })}
                        </div>
                        {m.result ? (
                          <span className="heading-xl" style={{ fontSize: "18px", color: "var(--green)" }}>{m.result}</span>
                        ) : <span className="badge badge-muted">{t.pending}</span>}
                      </div>
                      {isAdmin && (
                        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "6px" }}>
                          <input value={m.result} placeholder={t.scorePlaceholder} onChange={e => onUpdateRound(catIdx, ri, m.id, "result", e.target.value)} />
                          <input value={m.time} placeholder={t.timePlaceholder} onChange={e => onUpdateRound(catIdx, ri, m.id, "time", e.target.value)} />
                          <input value={m.court} placeholder={t.courtPlaceholder} onChange={e => onUpdateRound(catIdx, ri, m.id, "court", e.target.value)} />
                        </div>
                      )}
                    </div>
                  );
                })}
                {/* Next round button */}
                {canGenNextRound && ri === catKORounds.length - 1 && (
                  <button className="btn btn-secondary" style={{ alignSelf: "flex-start" }}
                    onClick={() => onGenerateRound(catIdx)}>
                    {lang === "en" ? "Generate next prelim round" : "Generar siguiente ronda previa"}
                  </button>
                )}
              </div>
            </div>
          ))}
    </div>
  );
}

/* ─── Team Builder ──────────────────────────────────────────── */
function TeamBuilder({ categories, teams, setTeams, isAdmin, t }) {
  const numTeams = teams.length;

  const allQualified = categories.map((cat, ci) => {
    const qual = getQualifiedEquipos(cat);
    const thirds = getBestThirdsEquipos(cat, Math.max(0, numTeams - qual.length));
    return [...qual, ...thirds];
  });

  const posLabel = (src) => {
    if (!src) return "";
    return `${src.position + 1}º${String.fromCharCode(65 + src.groupIdx)}`;
  };

  const updateMember = (teamIdx, catIdx, player) => {
    const ns = teams.map((tm, ti) => ti !== teamIdx ? tm : {
      ...tm,
      members: tm.members.map((m, ci) => ci !== catIdx ? m : player),
      memberSources: (tm.memberSources || []).map((s, ci) => {
        if (ci !== catIdx) return s;
        const found = allQualified[catIdx].find(q => q.player === player);
        return found ? { groupIdx: found.groupIdx, position: found.position } : null;
      }),
    });
    setTeams(ns);
  };

  const updateTeamName = (teamIdx, name) => {
    setTeams(teams.map((tm, ti) => ti !== teamIdx ? tm : { ...tm, name }));
  };

  if (!isAdmin) {
    return (
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", minWidth: "500px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              <th style={{ padding: "8px", textAlign: "left", color: "var(--text-muted)", fontSize: "0.72rem", textTransform: "uppercase" }}>Equipo</th>
              {categories.map((cat, ci) => (
                <th key={ci} style={{ padding: "8px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.72rem", textTransform: "uppercase" }}>{t.catShort(ci + 1)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teams.map((tm, ti) => (
              <tr key={ti} style={{ borderBottom: "1px solid var(--border)", background: ti % 2 === 0 ? "var(--bg2)" : "transparent" }}>
                <td style={{ padding: "8px", fontWeight: 700 }}>{tm.name}</td>
                {categories.map((_, ci) => (
                  <td key={ci} style={{ padding: "8px", textAlign: "center" }}>
                    <span style={{ fontSize: "0.85rem" }}>{tm.members[ci] || "—"}</span>
                    {tm.memberSources?.[ci] && (
                      <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginLeft: "4px" }}>
                        [{posLabel(tm.memberSources[ci])}]
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {teams.map((tm, ti) => (
        <div className="card" key={ti}>
          <div className="card-body" style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "var(--green)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "13px", color: "#080e14", flexShrink: 0 }}>{ti + 1}</div>
              <input value={tm.name} onChange={e => updateTeamName(ti, e.target.value)}
                style={{ fontWeight: 700, background: "transparent", border: "none", outline: "none", fontSize: "1rem", color: "var(--text)", flex: 1, padding: 0 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${categories.length}, 1fr)`, gap: "8px" }}>
              {categories.map((cat, ci) => (
                <div key={ci}>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "4px" }}>
                    {t.catShort(ci + 1)}
                  </div>
                  <select value={tm.members[ci] || ""}
                    onChange={e => updateMember(ti, ci, e.target.value)}
                    style={{ fontSize: "0.82rem" }}>
                    <option value="">{t.selectPlayer}</option>
                    {allQualified[ci].map((q, qi) => (
                      <option key={qi} value={q.player}>
                        {q.player} [{q.position + 1}º{String.fromCharCode(65 + q.groupIdx)}]
                      </option>
                    ))}
                  </select>
                  {tm.members[ci] && tm.memberSources?.[ci] && (
                    <div style={{ fontSize: "0.68rem", color: "var(--green)", marginTop: "3px" }}>
                      {posLabel(tm.memberSources[ci])}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Team Encounter Card ───────────────────────────────────── */
function TeamEncounterCard({ encounter, roundIdx, teams, categories, isAdmin, onChange, t }) {
  const [open, setOpen] = useState(true);
  const lang = useLang();

  if (encounter.byeWinner !== undefined && encounter.byeWinner !== null) {
    const tm = teams[encounter.team1Idx];
    return (
      <div className="match-row" style={{ opacity: 0.55, borderLeft: "3px solid var(--text-muted)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 700 }}>{tm?.name || "TBD"}</div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{lang === "en" ? "No opponent (BYE)" : "Sin rival (BYE)"}</div>
          </div>
          <span className="badge badge-muted">{lang === "en" ? "Advances →" : "Pasa directo →"}</span>
        </div>
      </div>
    );
  }

  const t1 = encounter.team1Idx !== null && encounter.team1Idx !== undefined ? teams[encounter.team1Idx] : null;
  const t2 = encounter.team2Idx !== null && encounter.team2Idx !== undefined ? teams[encounter.team2Idx] : null;
  const result = teamEncounterResult(encounter);
  const hasWinner = result.winner !== null && result.winner !== undefined;
  const needsManual = result.tied && encounter.manualWinner === null;

  const scoreLabel = result.played > 0
    ? `${result.w1 ?? 0}-${result.w2 ?? 0}` : null;

  return (
    <div className={`card${hasWinner ? " has-result" : ""}`} style={{ marginBottom: "10px", borderLeft: hasWinner ? "3px solid var(--green-dim)" : "3px solid transparent" }}>
      {/* Header */}
      <div style={{ padding: "14px 18px", cursor: "pointer" }} onClick={() => setOpen(p => !p)}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ flex: 1 }}>
            {[t1, t2].map((tm, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: idx === 0 ? "4px" : 0 }}>
                <span style={{
                  fontWeight: hasWinner && result.winner === idx ? 700 : 400,
                  fontSize: "1rem",
                  color: hasWinner && result.winner === idx ? "var(--green)" : hasWinner ? "var(--text-muted)" : "var(--text)"
                }}>{tm?.name || "TBD"}</span>
                {hasWinner && result.winner === idx && <span style={{ fontSize: "0.7rem", color: "var(--green)" }}>●</span>}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {scoreLabel && (
              <span className="heading-xl" style={{ fontSize: "22px", color: needsManual ? "var(--yellow)" : "var(--green)" }}>
                {scoreLabel}
              </span>
            )}
            {needsManual && <span className="badge badge-yellow">⚠️ {lang === "en" ? "Tie" : "Empate"}</span>}
            {!scoreLabel && <span className="badge badge-muted">{t.pending}</span>}
            <span style={{ color: "var(--text-muted)", transform: open ? "rotate(0)" : "rotate(-90deg)", transition: "transform 0.2s" }}>▼</span>
          </div>
        </div>
      </div>

      {/* Sub-matches */}
      {open && (
        <div style={{ borderTop: "1px solid var(--border)", padding: "12px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {(encounter.subMatches || []).map((sm, si) => {
            const smScore = parseScore(sm.result);
            const smWinner = sm.result ? (smScore.s1 > smScore.s2 ? 0 : 1) : null;
            return (
              <div key={si} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: isAdmin ? "8px" : 0 }}>
                  <span className="badge badge-muted" style={{ flexShrink: 0 }}>{t.catShort(sm.catIdx + 1)}</span>
                  <div style={{ flex: 1 }}>
                    {[sm.p1, sm.p2].map((p, pi) => (
                      <span key={pi} style={{
                        display: "block", fontSize: "0.85rem",
                        fontWeight: smWinner === pi ? 700 : 400,
                        color: smWinner === pi ? "var(--green)" : smWinner !== null && smWinner !== pi ? "var(--text-muted)" : "var(--text)"
                      }}>{p}</span>
                    ))}
                  </div>
                  {sm.result && (
                    <span className="heading-xl" style={{ fontSize: "16px", color: "var(--green)" }}>{sm.result}</span>
                  )}
                  {!sm.result && <span className="badge badge-muted" style={{ fontSize: "0.7rem" }}>{t.pending}</span>}
                </div>
                {isAdmin && (
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "6px" }}>
                    <input value={sm.result} placeholder={t.scorePlaceholder}
                      onChange={e => onChange(roundIdx, encounter.id, si, "result", e.target.value)} />
                    <input value={sm.time} placeholder={t.timePlaceholder}
                      onChange={e => onChange(roundIdx, encounter.id, si, "time", e.target.value)} />
                    <input value={sm.court} placeholder={t.courtPlaceholder}
                      onChange={e => onChange(roundIdx, encounter.id, si, "court", e.target.value)} />
                  </div>
                )}
              </div>
            );
          })}

          {/* Manual winner if tied */}
          {isAdmin && needsManual && (
            <div style={{ background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.3)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
              <div style={{ fontSize: "0.82rem", color: "var(--yellow)", marginBottom: "8px", fontWeight: 600 }}>
                ⚠️ {t.teamTied}
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                {[t1, t2].map((tm, idx) => (
                  <button key={idx} className="btn btn-secondary" style={{ flex: 1, fontSize: "0.82rem" }}
                    onClick={() => onChange(roundIdx, encounter.id, null, "manualWinner", idx)}>
                    🏆 {tm?.name}
                  </button>
                ))}
              </div>
            </div>
          )}
          {isAdmin && result.manual && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                {lang === "en" ? "Winner decided manually:" : "Ganador decidido manualmente:"} <strong style={{ color: "var(--green)" }}>{(result.winner === 0 ? t1 : t2)?.name}</strong>
              </span>
              <button className="btn btn-ghost" style={{ padding: "3px 8px", fontSize: "0.72rem" }}
                onClick={() => onChange(roundIdx, encounter.id, null, "manualWinner", null)}>
                ✕ {lang === "en" ? "Reset" : "Deshacer"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Equipos Tournament App ────────────────────────────────── */
function EquiposTournamentApp({ tournament, onBack }) {
  const lang = useLang();
  const t = T[lang];
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPwModal, setShowPwModal] = useState(false);
  const [activeTab, setActiveTab] = useState("cat_0");
  const [toast, setToast] = useState(null);
  const saveTimer = useRef(null);

  const s = tournament.state || {};
  const tournamentAdminPassword = s.adminPassword || "";
  const numCats = s.numCategories || 4;

  const initCategories = () => Array.from({ length: numCats }, (_, i) => ({
    id: i, name: t.catName(i + 1), input: "", groupSize: 3, qpg: 1, groups: [], matches: [],
  }));

  const [categories, setCategories] = useState(s.categories || initCategories());
  const [teams, setTeams] = useState(s.teams || []);
  const [teamRounds, setTeamRounds] = useState(s.teamRounds || []);
  const [numTeams, setNumTeams] = useState(s.numTeams || 4);
  const [koSeeds, setKoSeeds] = useState(s.koSeeds || {});

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const persist = useCallback((state) => {
    clearTimeout(saveTimer.current);
    const safe = { adminPassword: tournamentAdminPassword, format: "equipos", numCategories: numCats, ...state };
    saveTimer.current = setTimeout(async () => {
      const { error } = await supabase.from("tournaments").update({ state: safe }).eq("id", tournament.id);
      if (!error) showToast(t.autoSaved);
      else showToast(t.saveError, "error");
    }, 1000);
  }, [tournament.id, tournamentAdminPassword, numCats]);

  // Generate groups for a category
  const generateGroupsCat = (ci) => {
    const cat = categories[ci];
    const players = (cat.input || "").split(",").map(s => s.trim()).filter(Boolean);
    const sh = shuffle(players);
    const gs = smartDistribute(sh, cat.groupSize || 3);
    const newMatches = gs.map(g => {
      const m = []; let id = 0;
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++)
          m.push({ id: id++, p1: g[i], p2: g[j], result: "", time: "", court: "" });
      return m;
    });
    const nc = categories.map((c, i) => i !== ci ? c : { ...c, groups: gs, matches: newMatches });
    setCategories(nc);
    persist({ categories: nc, teams, teamRounds, numTeams, koSeeds });
  };

  // Update a category's config or a match
  const updateCat = (ci, changes, groupIdx, matchId, field, val) => {
    const nc = categories.map((c, i) => {
      if (i !== ci) return c;
      if (changes) return { ...c, ...changes };
      // Update match
      return {
        ...c,
        matches: c.matches.map((g, gi) =>
          gi !== groupIdx ? g : g.map(m => m.id === matchId ? { ...m, [field]: val } : m)
        )
      };
    });
    setCategories(nc);
    persist({ categories: nc, teams, teamRounds, numTeams, koSeeds });
  };

  // Generate preliminary KO round for a category
  const generatePrelimRound = (ci) => {
    const cat = categories[ci];
    const allQual = getAllQualifiedCat(cat);
    const catKORounds = cat.catKORounds || [];
    
    // Get current players to seed (from group quals or last round winners)
    const toSeed = catKORounds.length === 0
      ? allQual
      : getRoundWinners(catKORounds[catKORounds.length - 1], allQual);
    
    const newRound = generateCatPrelimRound(toSeed, CAT_TARGET);
    if (!newRound) return;
    
    const nc = categories.map((c, i) => i !== ci ? c : {
      ...c, catKORounds: [...(c.catKORounds || []), newRound]
    });
    setCategories(nc);
    persist({ categories: nc, teams, teamRounds, numTeams, koSeeds });
  };

  // Update a prelim round match
  const updateRoundMatch = (ci, ri, matchId, field, val) => {
    if (!isAdmin) return;
    const nc = categories.map((c, catI) => {
      if (catI !== ci) return c;
      return {
        ...c,
        catKORounds: (c.catKORounds || []).map((round, roundI) =>
          roundI !== ri ? round :
          round.map(m => m.id === matchId ? { ...m, [field]: val } : m)
        )
      };
    });
    setCategories(nc);
    persist({ categories: nc, teams, teamRounds, numTeams, koSeeds });
  };

  // Auto-suggest teams using final 4 of each category
  const handleSuggestTeams = () => {
    const finalFours = categories.map(cat => getCatFinalFour(cat));
    const allReady = finalFours.every(ff => ff.length >= CAT_TARGET);
    const suggested = formTeamsRandom(allReady ? finalFours : finalFours.map(ff => ff.length > 0 ? ff : getAllQualifiedCat(categories[0]).slice(0, CAT_TARGET)));
    setTeams(suggested);
    persist({ categories, teams: suggested, teamRounds, numTeams: suggested.length, koSeeds });
  };

  const allCatsReady = categories.every(cat => isCatReadyForTeams(cat));
  const readyCount = categories.filter(cat => isCatReadyForTeams(cat)).length;

  // Generate team bracket
  const handleGenerateTeamBracket = () => {
    const size = nextPow2(teams.length);
    // Seed teams: sort by sum of group positions (lower = better)
    const scored = teams.map((tm, idx) => ({
      ...tm, origIdx: idx,
      seed: (tm.memberSources || []).reduce((acc, src) => acc + (src ? src.position : 99), 0)
    })).sort((a, b) => a.seed - b.seed);

    // Fill to power of 2 with BYEs
    while (scored.length < size) scored.push(null);

    // Build bracket round
    const r0 = [];
    const seedMap = {};
    scored.forEach((tm, i) => { if (tm) seedMap[tm.name] = `#${i + 1}`; });

    for (let i = 0; i < scored.length; i += 2) {
      const t1 = scored[i], t2 = scored[i + 1];
      // Find original indices
      const t1Idx = t1 ? teams.findIndex(tm => tm.id === t1.id) : null;
      const t2Idx = t2 ? teams.findIndex(tm => tm.id === t2.id) : null;
      r0.push({
        id: i / 2, team1Idx: t1Idx,
        team2Idx: t2Idx !== -1 ? t2Idx : null,
        subMatches: (t1 && t2) ? categories.map((_, ci) => ({
          catIdx: ci, p1: t1.members[ci] || "TBD", p2: t2.members[ci] || "TBD",
          result: "", time: "", court: "",
        })) : [],
        manualWinner: null,
        byeWinner: t2 ? undefined : 0,
      });
    }
    setTeamRounds([r0]);
    setKoSeeds(seedMap);
    setActiveTab("equipos_bracket");
    persist({ categories, teams, teamRounds: [r0], numTeams, koSeeds: seedMap });
  };

  // Update team encounter
  const updateTeamMatch = (ri, encounterId, subIdx, field, val) => {
    // 1. Apply the change
    let nr = teamRounds.map((round, rIdx) => {
      if (rIdx !== ri) return round;
      return round.map(enc => {
        if (enc.id !== encounterId) return enc;
        if (field === "manualWinner") return { ...enc, manualWinner: val };
        return {
          ...enc,
          subMatches: enc.subMatches.map((sm, si) =>
            si !== subIdx ? sm : { ...sm, [field]: val }
          )
        };
      });
    });

    // 2. Check if all encounters in this round are decided
    const currentRound = nr[ri];
    const allDecided = currentRound.every(enc => {
      if (enc.byeWinner !== undefined && enc.byeWinner !== null) return true;
      const res = teamEncounterResult(enc);
      return res.winner !== null;
    });

    // 3. If all decided and no next round yet → create it
    if (allDecided && nr.length === ri + 1) {
      const winners = currentRound.map(enc => {
        if (enc.byeWinner !== undefined && enc.byeWinner !== null) return enc.team1Idx;
        const res = teamEncounterResult(enc);
        return res.winner === 0 ? enc.team1Idx : enc.team2Idx;
      });

      // Only create next round if more than 1 winner (otherwise it's the final)
      if (winners.length > 1) {
        const nextRound = [];
        for (let i = 0; i < winners.length; i += 2) {
          const t1Idx = winners[i];
          const t2Idx = winners[i + 1] ?? null;
          const t1 = teams[t1Idx];
          const t2 = t2Idx !== null ? teams[t2Idx] : null;
          nextRound.push({
            id: i / 2,
            team1Idx: t1Idx,
            team2Idx: t2Idx,
            subMatches: (t1 && t2) ? categories.map((_, ci) => ({
              catIdx: ci,
              p1: t1.members[ci] || "TBD",
              p2: t2.members[ci] || "TBD",
              result: "", time: "", court: "",
            })) : [],
            manualWinner: null,
            byeWinner: t2 ? undefined : 0,
          });
        }
        nr = [...nr, nextRound];
        // Switch to new round tab
        setActiveTab("equipos_bracket");
      }
    }

    setTeamRounds(nr);
    persist({ categories, teams, teamRounds: nr, numTeams, koSeeds });
  };

  // Champion — last round must be a single encounter (the final)
  const lastTeamRound = teamRounds[teamRounds.length - 1];
  const teamChampion = (() => {
    if (!lastTeamRound || lastTeamRound.length !== 1) return null;
    const enc = lastTeamRound[0];
    const res = teamEncounterResult(enc);
    if (res.winner === null) return null;
    const winTeamIdx = res.winner === 0 ? enc.team1Idx : enc.team2Idx;
    return teams[winTeamIdx] || null;
  })();

  const tabs = [
    ...categories.map((cat, i) => [`cat_${i}`, t.catShort(i + 1)]),
    ["equipos_build", t.teamsTab],
    ...(teamRounds.length > 0 ? [["equipos_bracket", t.teamBracketTitle]] : []),
  ];


  return (
    <div style={{ maxWidth: "960px", margin: "0 auto", padding: "24px 16px 80px" }}>
      {showPwModal && (
        <PasswordModal correctPassword={tournamentAdminPassword}
          onSuccess={() => { setIsAdmin(true); setShowPwModal(false); showToast(t.adminActivated); }}
          onCancel={() => setShowPwModal(false)} />
      )}
      {toast && <Toast message={toast.msg} type={toast.type} />}

      {/* Header */}
      <div className="fade-up" style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
          <div>
            <button className="btn btn-ghost" style={{ fontSize: "0.78rem", padding: "4px 10px", marginBottom: "10px" }} onClick={onBack}>
              {t.backAll}
            </button>
            <h1 className="heading-xl" style={{ fontSize: "32px", lineHeight: 1 }}>
              {tournament.sport === "padel" ? "🏓" : "🎾"} {tournament.name.toUpperCase()}
            </h1>
            <div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap" }}>
              <span className="badge badge-green">👥 {lang === "en" ? "Team tournament" : "Torneo por equipos"}</span>
              <span className="badge badge-muted">{numCats} {lang === "en" ? "categories" : "categorías"}</span>
              {teamChampion && <span className="badge badge-yellow">🏆 {teamChampion.name}</span>}
            </div>
          </div>
          <div style={{ display: "flex", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "4px", gap: "4px" }}>
            <button className={`btn ${!isAdmin ? "btn-secondary" : "btn-ghost"}`}
              style={{ padding: "6px 14px", fontSize: "0.82rem", border: "none" }}
              onClick={() => setIsAdmin(false)}>👁 {t.viewMode.replace("👁 ", "")}</button>
            <button className={`btn ${isAdmin ? "btn-primary" : "btn-ghost"}`}
              style={{ padding: "6px 14px", fontSize: "0.82rem", border: "none" }}
              onClick={() => { if (isAdmin) return; setShowPwModal(true); }}>🔐 {t.adminMode.replace("🔐 ", "")}</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="fade-up" style={{ display: "flex", gap: "4px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "4px", marginBottom: "20px", flexWrap: "wrap" }}>
        {tabs.map(([tab, label]) => (
          <button key={tab} className={`btn ${activeTab === tab ? "btn-primary" : "btn-ghost"}`}
            style={{ padding: "6px 14px", fontSize: "0.85rem", border: "none" }}
            onClick={() => setActiveTab(tab)}>{label}</button>
        ))}
      </div>

      {/* Category tabs */}
      {categories.map((cat, ci) => activeTab === `cat_${ci}` && (
        <CategoryPanel key={ci} cat={cat} catIdx={ci} catName={t.catName(ci + 1)}
          isAdmin={isAdmin} t={t}
          onGenerate={generateGroupsCat}
          onUpdate={updateCat}
          onGenerateRound={generatePrelimRound}
          onUpdateRound={updateRoundMatch} />
      ))}

      {/* Team builder */}
      {activeTab === "equipos_build" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {isAdmin && (
            <div className="card">
              <div className="card-header">
                <span style={{ fontWeight: 700 }}>⚙️ {t.buildTeams}</span>
                <span className={`badge ${allCatsReady ? "badge-green" : "badge-yellow"}`}>
                  {readyCount}/{categories.length} {lang === "en" ? "categories ready" : "categorías listas"}
                </span>
              </div>
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {/* Category readiness indicators */}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {categories.map((cat, ci) => {
                    const ready = isCatReadyForTeams(cat);
                    const ff = getCatFinalFour(cat);
                    return (
                      <div key={ci} style={{ background: ready ? "var(--green-glow)" : "var(--surface2)", border: `1px solid ${ready ? "rgba(126,202,60,0.3)" : "var(--border)"}`, borderRadius: "var(--radius-sm)", padding: "8px 12px", minWidth: "120px" }}>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: ready ? "var(--green)" : "var(--text-muted)", marginBottom: "4px" }}>
                          {ready ? "✅" : "⏳"} {t.catShort(ci + 1)}
                        </div>
                        <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                          {ff.length} / {CAT_TARGET} {lang === "en" ? "ready" : "listos"}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button className="btn btn-secondary" disabled={!allCatsReady}
                    onClick={handleSuggestTeams}>{t.suggestTeams}</button>
                  <button className="btn btn-primary"
                    disabled={teams.length === 0}
                    onClick={handleGenerateTeamBracket}>{t.generateTeamBracket}</button>
                </div>
                {!allCatsReady && (
                  <p style={{ fontSize: "0.78rem", color: "var(--yellow)" }}>
                    ⚠️ {lang === "en" ? "Complete all category preliminary rounds first" : "Completa las rondas previas de todas las categorías primero"}
                  </p>
                )}
              </div>
            </div>
          )}

          {teams.length > 0 ? (
            <TeamBuilder categories={categories} teams={teams}
              setTeams={(ns) => { setTeams(ns); persist({ categories, teams: ns, teamRounds, numTeams, koSeeds }); }}
              isAdmin={isAdmin} t={t} />
          ) : (
            <div style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: "40px", opacity: 0.35, marginBottom: "12px" }}>👥</div>
              <div style={{ fontWeight: 600, marginBottom: "6px" }}>{lang === "en" ? "No teams yet" : "Sin equipos todavía"}</div>
              <div style={{ fontSize: "0.85rem" }}>{isAdmin ? t.suggestTeams : t.noGroupsView}</div>
            </div>
          )}
        </div>
      )}

      {/* Team bracket */}
      {activeTab === "equipos_bracket" && teamRounds.length > 0 && (
        <div className="card fade-up">
          <div className="card-header">
            <span style={{ fontWeight: 700 }}>{t.teamBracketTitle}</span>
            {teamChampion && <span className="badge badge-yellow">🏆 {teamChampion.name}</span>}
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {teamRounds.map((round, ri) => {
              const realCount = round.filter(e => e.team2Idx !== null).length;
              if (realCount === 0) return null;
              return (
                <div key={ri}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <span className="heading-xl" style={{ fontSize: "16px", color: "var(--green)" }}>
                      {getRoundName(round.length, lang).toUpperCase()}
                    </span>
                    <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
                    <span className="badge badge-muted">{realCount} {realCount === 1 ? t.match : t.matches}</span>
                  </div>
                  {round.map((enc, ei) => (
                    <TeamEncounterCard key={enc.id} encounter={enc} roundIdx={ri}
                      teams={teams} categories={categories}
                      isAdmin={isAdmin && enc.team1Idx !== null}
                      onChange={updateTeamMatch} t={t} />
                  ))}
                  {/* Button to manually advance to next round if auto-generation missed */}
                  {isAdmin && ri === teamRounds.length - 1 && round.length > 1 && (() => {
                    const allWon = round.every(enc => {
                      if (enc.byeWinner !== undefined && enc.byeWinner !== null) return true;
                      const res = teamEncounterResult(enc);
                      return res.winner !== null;
                    });
                    if (!allWon) return null;
                    return (
                      <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "10px", background: "var(--green-glow2)", border: "1px solid rgba(126,202,60,0.2)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
                        <span style={{ fontSize: "0.85rem", color: "var(--green)", flex: 1 }}>
                          ✅ {lang === "en" ? "All matches decided — generate next round" : "Todos los partidos decididos — genera la siguiente ronda"}
                        </span>
                        <button className="btn btn-primary" style={{ padding: "7px 16px", fontSize: "0.85rem" }}
                          onClick={() => {
                            const winners = round.map(enc => {
                              if (enc.byeWinner !== undefined && enc.byeWinner !== null) return enc.team1Idx;
                              const res = teamEncounterResult(enc);
                              return res.winner === 0 ? enc.team1Idx : enc.team2Idx;
                            });
                            const nextRound = [];
                            for (let i = 0; i < winners.length; i += 2) {
                              const t1Idx = winners[i];
                              const t2Idx = winners[i + 1] ?? null;
                              const t1 = teams[t1Idx];
                              const t2 = t2Idx !== null ? teams[t2Idx] : null;
                              nextRound.push({
                                id: i / 2, team1Idx: t1Idx, team2Idx: t2Idx,
                                subMatches: (t1 && t2) ? categories.map((_, ci) => ({
                                  catIdx: ci, p1: t1.members[ci] || "TBD", p2: t2.members[ci] || "TBD",
                                  result: "", time: "", court: "",
                                })) : [],
                                manualWinner: null,
                                byeWinner: t2 ? undefined : 0,
                              });
                            }
                            const nr = [...teamRounds, nextRound];
                            setTeamRounds(nr);
                            persist({ categories, teams, teamRounds: nr, numTeams, koSeeds });
                          }}>
                          {lang === "en" ? "Generate next round →" : "Generar siguiente ronda →"}
                        </button>
                      </div>
                    );
                  })()}
                </div>
              );
            })}

            {teamChampion && (
              <div style={{
                background: "linear-gradient(135deg, rgba(126,202,60,0.15), rgba(126,202,60,0.05))",
                border: "1px solid rgba(126,202,60,0.4)", borderRadius: "var(--radius)",
                padding: "28px", textAlign: "center", animation: "pulse-green 2s infinite"
              }}>
                <div style={{ fontSize: "44px", marginBottom: "8px" }}>🏆</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>{lang === "en" ? "Champion Team" : "Equipo Campeón"}</div>
                <div className="heading-xl" style={{ fontSize: "36px", color: "var(--green)", marginTop: "6px" }}>{teamChampion.name.toUpperCase()}</div>
                <div style={{ marginTop: "8px", display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                  {(teamChampion.members || []).map((m, mi) => (
                    <span key={mi} className="badge badge-muted">{t.catShort(mi + 1)}: {m}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Tournament List Screen ────────────────────────────────── */
function TournamentList({ onNew, onLoad, onOpenClub }) {
  const lang = useLang();
  const t = T[lang];
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("list"); // list | map
  const [search, setSearch] = useState("");
  const [filterSport, setFilterSport] = useState("all");   // all | tenis | padel
  const [filterFormat, setFilterFormat] = useState("all"); // all | torneo | liga
  const [filterStatus, setFilterStatus] = useState("active"); // all | active | done
  const [confirm, setConfirm] = useState(null);
  const [deleteError, setDeleteError] = useState(false);
  const [deletePw, setDeletePw] = useState("");
  const [deleteShaking, setDeleteShaking] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("tournaments")
      .select("id, name, sport, location, lat, lng, created_at, state")
      .order("created_at", { ascending: false });
    setTournaments(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  // Load Leaflet script once
  useEffect(() => {
    if (window.L) return;
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    document.head.appendChild(script);
  }, []);

  const tryDelete = () => {
    if (deletePw !== confirm.adminPassword) {
      setDeleteError(true);
      setDeleteShaking(true);
      setDeletePw("");
      setTimeout(() => setDeleteShaking(false), 500);
      return;
    }
    del(confirm.id);
  };

  const del = async (id) => {
    await supabase.from("tournaments").delete().eq("id", id);
    setConfirm(null); setDeletePw(""); setDeleteError(false);
    load();
  };

  const getChampion = (state) => {
    if (!state?.rounds?.length) return null;
    const last = state.rounds[state.rounds.length - 1];
    return last?.length === 1 ? getWinner(last[0]) : null;
  };

  const isDone = (tr) => isTournamentDone(tr);
  const getProgress = (st) => tournamentProgress({ state: st });

  const filtered = tournaments.filter(tr => {
    const q = search.toLowerCase();
    if (q && !tr.name.toLowerCase().includes(q) && !(tr.location || "").toLowerCase().includes(q)) return false;
    if (filterSport !== "all" && tr.sport !== filterSport) return false;
    if (filterFormat !== "all" && (tr.state?.format || "torneo") !== filterFormat) return false;
    if (filterStatus === "done" && !isDone(tr)) return false;
    if (filterStatus === "active" && isDone(tr)) return false;
    return true;
  });

  const anyFilter = search || filterSport !== "all" || filterFormat !== "all";
  const clearAll = () => { setSearch(""); setFilterSport("all"); setFilterFormat("all"); };

  return (
    <div style={{ minHeight: "100vh", padding: "32px 16px" }}>

      {/* Delete with password modal */}
      {confirm && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "24px"
        }}>
          <div className={`card fade-up${deleteShaking ? " shake" : ""}`} style={{ width: "100%", maxWidth: "360px" }}>
            <div className="card-header">
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "20px" }}>🗑</span>
                <span style={{ fontWeight: 700 }}>{t.deleteTournament}</span>
              </div>
              <button className="btn btn-ghost" style={{ padding: "4px 10px", fontSize: "0.8rem" }}
                onClick={() => { setConfirm(null); setDeletePw(""); setDeleteError(false); }}>✕</button>
            </div>
            <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                {t.deleteConfirmMsg(confirm.name)}
              </p>
              <div>
                <input
                  type="password" value={deletePw} placeholder={t.tournamentPassword}
                  autoFocus
                  onChange={e => { setDeletePw(e.target.value); setDeleteError(false); }}
                  onKeyDown={e => e.key === "Enter" && tryDelete()}
                  style={deleteError ? { borderColor: "var(--red)", boxShadow: "0 0 0 3px rgba(224,92,92,0.15)" } : {}}
                />
                {deleteError && <p style={{ fontSize: "0.78rem", color: "var(--red)", marginTop: "6px" }}>{t.wrongPassword}</p>}
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn btn-secondary" style={{ flex: 1 }}
                  onClick={() => { setConfirm(null); setDeletePw(""); setDeleteError(false); }}>{t.cancel}</button>
                <button className="btn btn-primary" style={{ flex: 1, background: "var(--red)" }}
                  onClick={tryDelete}>{t.delete}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        {/* Hero */}
        <div className="fade-up" style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ fontSize: "52px", marginBottom: "12px" }}>🏆</div>
          <h1 className="heading-xl" style={{ fontSize: "56px" }}>
            TORNEO<span style={{ color: "var(--green)" }}>PRO</span>
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "8px" }}>
            {t.appTagline}
          </p>
        </div>

        <div className="fade-up fade-up-1" style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          <button className="btn btn-primary" style={{ flex: 1, padding: "14px", fontSize: "1rem" }} onClick={onNew}>
            {t.newTournament}
          </button>
          <button
            className={`btn ${viewMode === "map" ? "btn-primary" : "btn-secondary"}`}
            style={{ padding: "14px 20px", fontSize: "1.2rem" }}
            onClick={() => setViewMode(v => v === "map" ? "list" : "map")}
            title={lang === "en" ? "Map view" : "Ver en mapa"}
          >🗺</button>
        </div>

        {/* Search + Filters */}
        <div className="fade-up fade-up-1" style={{ marginBottom: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "13px", top: "50%", transform: "translateY(-50%)", fontSize: "1rem", pointerEvents: "none", color: "var(--text-muted)" }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={lang === "en" ? "Search by name or club/city..." : "Buscar por nombre o club/ciudad..."}
              style={{ paddingLeft: "38px", paddingRight: search ? "36px" : "12px" }}
            />
            {search && (
              <button onClick={() => setSearch("")}
                style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "1.1rem", padding: "4px" }}>✕</button>
            )}
          </div>

          {/* Filter chips */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", marginRight: "2px" }}>
              {t.filterBy}:
            </span>
            {/* Sport */}
            {[["all", "🎾+🏓"], ["tenis", "🎾"], ["padel", "🏓"]].map(([val, label]) => (
              <button key={val} onClick={() => setFilterSport(val)}
                className={`btn ${filterSport === val ? "btn-primary" : "btn-ghost"}`}
                style={{ padding: "4px 10px", fontSize: "0.78rem", border: filterSport === val ? "none" : undefined }}>
                {label}
              </button>
            ))}
            <span style={{ width: "1px", height: "20px", background: "var(--border)", margin: "0 2px" }} />
            {/* Format */}
            {[["all", lang === "en" ? "All" : "Todos"], ["torneo", "🏆"], ["liga", "📋"]].map(([val, label]) => (
              <button key={val} onClick={() => setFilterFormat(val)}
                className={`btn ${filterFormat === val ? "btn-primary" : "btn-ghost"}`}
                style={{ padding: "4px 10px", fontSize: "0.78rem", border: filterFormat === val ? "none" : undefined }}>
                {label}
              </button>
            ))}
            {anyFilter && (
              <button onClick={clearAll}
                className="btn btn-ghost"
                style={{ padding: "4px 10px", fontSize: "0.78rem", color: "var(--red)", borderColor: "rgba(224,92,92,0.3)", marginLeft: "4px" }}>
                ✕ {lang === "en" ? "Clear" : "Limpiar"}
              </button>
            )}
          </div>
        </div>

        {/* Map view */}
        {viewMode === "map" && (
          <div className="fade-up fade-up-2" style={{ marginBottom: "20px" }}>
            <MapView tournaments={filtered} onLoad={onLoad} />
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "8px", textAlign: "center" }}>
              {lang === "en"
                ? `${filtered.filter(tr => tr.lat && tr.lng).length} of ${filtered.length} tournaments have location · Los filtros siguen activos`
                : `${filtered.filter(tr => tr.lat && tr.lng).length} de ${filtered.length} torneos tienen ubicación · Los filtros siguen activos`}
            </p>
          </div>
        )}

        {/* History list */}
        {viewMode === "list" && <div className="fade-up fade-up-2">
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {anyFilter && filterStatus === "all"
                ? `${filtered.length} ${lang === "en" ? "result" : "resultado"}${filtered.length !== 1 ? "s" : ""}`
                : lang === "en" ? "Tournaments" : "Torneos"}
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
            {/* Toggle finalizados */}
            <button
              className={`btn ${filterStatus === "all" || filterStatus === "done" ? "btn-secondary" : "btn-ghost"}`}
              style={{ padding: "4px 12px", fontSize: "0.75rem", flexShrink: 0 }}
              onClick={() => setFilterStatus(s => s === "active" ? "all" : "active")}
            >
              {filterStatus === "active"
                ? (lang === "en" ? "Show finished" : "Ver finalizados")
                : (lang === "en" ? "Hide finished" : "Ocultar finalizados")}
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: "28px", marginBottom: "10px" }}>⏳</div>
              <div style={{ fontSize: "0.9rem" }}>{t.loading}</div>
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: "40px", opacity: 0.35, marginBottom: "12px" }}>{anyFilter ? "🔍" : "📋"}</div>
              <div>{anyFilter ? (lang === "en" ? "No tournaments match your filters" : "Ningún torneo coincide con los filtros") : t.noTournaments}</div>
            </div>
          ) : (() => {
            // Group by location — clubs with 2+ tournaments get a club card
            const byClub = {};
            const solo = [];
            filtered.forEach(tr => {
              if (tr.location) {
                if (!byClub[tr.location]) byClub[tr.location] = [];
                byClub[tr.location].push(tr);
              } else {
                solo.push(tr);
              }
            });
            const clubs = Object.entries(byClub);
            const clubItems = clubs.filter(([, trs]) => trs.length >= 2);
            const clubSolo = clubs.filter(([, trs]) => trs.length === 1).map(([, trs]) => trs[0]);
            const allSolo = [...clubSolo, ...solo];

            return (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {/* Club cards */}
                {clubItems.map(([name, trs], i) => {
                  const active = trs.filter(tr => {
                    const all = tr.state?.format === "liga"
                      ? flatLigaMatches(tr.state?.ligaRounds || [])
                      : (tr.state?.matches || []).flat();
                    return all.length === 0 || !all.every(m => m.result);
                  });
                  const sports = [...new Set(trs.map(tr => tr.sport))];
                  return (
                    <div key={name} className="card fade-up" style={{ animationDelay: `${i * 0.05}s`, cursor: "pointer", borderLeft: "3px solid var(--green-dim)" }}
                      onClick={() => onOpenClub(name, trs)}>
                      <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
                        <div style={{ fontSize: "28px", flexShrink: 0 }}>📍</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "6px", color: "var(--text)" }}>{name}</div>
                          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                            <span className="badge badge-green">{trs.length} {lang === "en" ? "tournaments" : "torneos"}</span>
                            {active.length > 0 && <span className="badge badge-yellow">🟡 {active.length} {lang === "en" ? "active" : "activos"}</span>}
                            {sports.map(s => <span key={s} className="badge badge-muted">{s === "padel" ? "🏓" : "🎾"}</span>)}
                          </div>
                        </div>
                        <span style={{ color: "var(--green)", fontSize: "1.2rem" }}>›</span>
                      </div>
                    </div>
                  );
                })}
                {/* Individual tournaments */}
                {allSolo.map((tr, i) => (
                  <TournamentCard key={tr.id} tr={tr} i={clubItems.length + i} onLoad={onLoad}
                    onDelete={(tr) => { setDeletePw(""); setDeleteError(false); setConfirm({ id: tr.id, name: tr.name, adminPassword: tr.state?.adminPassword || "" }); }} />
                ))}
              </div>
            );
          })()}
        </div>}
      </div>
    </div>
  );
}

/* ─── New Tournament Form ───────────────────────────────────── */
function NewTournamentForm({ onBack, onCreated }) {
  const lang = useLang();
  const t = T[lang];
  const [name, setName] = useState("");
  const [sport, setSport] = useState("tenis");
  const [mode, setMode] = useState("individual");
  const [format, setFormat] = useState("torneo");
  const [numCategories, setNumCategories] = useState(4);
  const [adminPassword, setAdminPassword] = useState("");
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState(null); // { lat, lng }
  const [geocoding, setGeocoding] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleGeocode = async () => {
    if (!location.trim()) return;
    setGeocoding(true);
    const result = await geocode(location);
    setCoords(result);
    setGeocoding(false);
  };
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const create = async () => {
    if (!name.trim() || !adminPassword.trim()) return;
    setSaving(true); setError("");
    const { data, error: err } = await supabase
      .from("tournaments")
      .insert({ name: name.trim(), sport, location: location.trim() || null, lat: coords?.lat || null, lng: coords?.lng || null, state: { mode, format, numCategories, adminPassword: adminPassword.trim() } })
      .select().single();
    setSaving(false);
    if (err) setError("Error al crear el torneo. Comprueba la configuración de Supabase.");
    else onCreated(data);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div className="fade-up" style={{ width: "100%", maxWidth: "420px" }}>
        <button className="btn btn-ghost" style={{ marginBottom: "20px", fontSize: "0.82rem", padding: "4px 10px" }} onClick={onBack}>
          {t.back}
        </button>
        <div className="card">
          <div className="card-header">
            <span style={{ fontWeight: 700 }}>{t.newTournamentTitle}</span>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{t.tournamentName}</label>
              <input value={name} onChange={e => setName(e.target.value)}
                placeholder={t.tournamentNamePlaceholder}
                onKeyDown={e => e.key === "Enter" && create()} />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{t.clubCity}</label>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  value={location}
                  onChange={e => { setLocation(e.target.value); setCoords(null); }}
                  onBlur={handleGeocode}
                  placeholder={t.clubCityPlaceholder}
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "8px 12px", flexShrink: 0 }}
                  disabled={!location.trim() || geocoding}
                  onClick={handleGeocode}
                  title="Buscar en mapa"
                >{geocoding ? "⏳" : "📍"}</button>
              </div>
              {coords && (
                <>
                  <div style={{ fontSize: "0.76rem", color: "var(--green)", marginTop: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                    ✓ {lang === "en" ? "Location found — pin preview below" : "Ubicación encontrada — previsualización abajo"}
                  </div>
                  <MiniMap lat={coords.lat} lng={coords.lng} label={location} />
                </>
              )}
              {!coords && location.trim() && !geocoding && (
                <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: "6px" }}>
                  {lang === "en" ? "Press 📍 to pin on map" : "Pulsa 📍 para fijar en el mapa"}
                </div>
              )}
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{t.sport}</label>
              <div style={{ display: "flex", gap: "8px" }}>
                {[["tenis", t.tenis], ["padel", t.padel]].map(([val, label]) => (
                  <button key={val} className={`btn ${sport === val ? "btn-primary" : "btn-secondary"}`}
                    style={{ flex: 1 }} onClick={() => setSport(val)}>{label}</button>
                ))}
              </div>
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{t.tournamentType}</label>
              <div style={{ display: "flex", gap: "8px" }}>
                {[["individual", t.individual], ["parejas", t.parejas]].map(([val, label]) => (
                  <button key={val} className={`btn ${mode === val ? "btn-primary" : "btn-secondary"}`}
                    style={{ flex: 1 }} onClick={() => setMode(val)}>{label}</button>
                ))}
              </div>
              {mode === "parejas" && (
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "8px" }}>{t.parejasHint}</p>
              )}
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>{t.format}</label>
              <div style={{ display: "flex", gap: "8px" }}>
                {[["torneo", t.formatTorneo], ["liga", t.formatLiga], ["equipos", t.formatEquipos]].map(([val, label]) => (
                  <button key={val} className={`btn ${format === val ? "btn-primary" : "btn-secondary"}`}
                    style={{ flex: 1 }} onClick={() => setFormat(val)}>{label}</button>
                ))}
              </div>
              {format === "liga" && (
                <p style={{ fontSize: "0.78rem", color: "var(--green)", marginTop: "8px", background: "var(--green-glow2)", padding: "8px 10px", borderRadius: "var(--radius-sm)", border: "1px solid rgba(126,202,60,0.2)" }}>
                  {t.ligaHint}
                </p>
              )}
              {format === "equipos" && (
                <div style={{ marginTop: "10px" }}>
                  <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>{t.numCategorias}</label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {[2,3,4].map(n => (
                      <button key={n} className={`btn ${numCategories === n ? "btn-primary" : "btn-secondary"}`}
                        style={{ flex: 1 }} onClick={() => setNumCategories(n)}>{n}</button>
                    ))}
                  </div>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "8px" }}>
                    {t.catName(1)}, {t.catName(2)}{numCategories >= 3 ? `, ${t.catName(3)}` : ""}{numCategories === 4 ? `, ${t.catName(4)}` : ""}
                  </p>
                </div>
              )}
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "8px" }}>
                {t.adminPassword}
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPw ? "text" : "password"}
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  placeholder={t.adminPasswordPlaceholder}
                  style={{ paddingRight: "44px" }}
                />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", fontSize: "1rem", padding: "4px" }}>
                  {showPw ? "🙈" : "👁"}
                </button>
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "6px" }}>{t.adminPasswordHint}</p>
            </div>
            {error && <p style={{ fontSize: "0.82rem", color: "var(--red)", background: "rgba(224,92,92,0.1)", padding: "10px 12px", borderRadius: "var(--radius-sm)", border: "1px solid rgba(224,92,92,0.3)" }}>{t.supabaseError}</p>}
            <button className="btn btn-primary" style={{ width: "100%", padding: "12px" }}
              disabled={!name.trim() || !adminPassword.trim() || saving} onClick={create}>
              {saving ? t.creating : t.createTournament}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Tournament App (Main) ─────────────────────────────────── */
function TournamentApp({ tournament, onBack }) {
  const lang = useLang();
  const t = T[lang];
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPwModal, setShowPwModal] = useState(false);
  const [activeTab, setActiveTab] = useState("grupos");
  const [toast, setToast] = useState(null);
  const saveTimer = useRef(null);

  const s = tournament.state || {};
  const tournamentAdminPassword = s.adminPassword || "";
  const format = s.format || "torneo"; // torneo | liga
  const isLiga = format === "liga";
  const [koSeeds, setKoSeeds] = useState(s.koSeeds || {});
  const [input, setInput] = useState(s.input || "");
  const [mode] = useState(s.mode || "individual");
  const [groupSize, setGroupSize] = useState(s.groupSize || 4);
  const [qpg, setQpg] = useState(s.qpg || 2);
  const [groups, setGroups] = useState(s.groups || []);
  const [matches, setMatches] = useState(s.matches || []);
  const [rounds, setRounds] = useState(s.rounds || []);
  const [expandedGroups, setExpandedGroups] = useState({});

  const isPareja = mode === "parejas";
  const unitLabel = isPareja ? "pareja" : "jugador";
  const unitLabelPlural = isPareja ? "parejas" : "jugadores";
  const players = input.split(",").map(x => x.trim()).filter(Boolean);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const persist = useCallback((state) => {
    clearTimeout(saveTimer.current);
    // Always preserve base fields that must never be overwritten
    const safe = {
      adminPassword: tournamentAdminPassword,
      mode,
      format,
      ...state,
    };
    saveTimer.current = setTimeout(async () => {
      const { error } = await supabase.from("tournaments").update({ state: safe }).eq("id", tournament.id);
      if (!error) showToast(t.autoSaved);
      else showToast(t.saveError, "error");
    }, 1000);
  }, [tournament.id, tournamentAdminPassword, mode, format]);

  // Liga: rounds of round-robin matches (with backward-compat migration from flat ligaMatches)
  const [ligaRounds, setLigaRounds] = useState(() => migrateLigaRounds(s));
  const allLigaMatches = flatLigaMatches(ligaRounds);

  const createLiga = () => {
    const sh = shuffle(players);
    const rounds = roundRobinSchedule(sh);
    setLigaRounds(rounds);
    persist({ input, mode, format, ligaRounds: rounds });
  };

  const updLiga = (roundId, matchId, field, val) => {
    if (!isAdmin) return;
    const nr = ligaRounds.map(r => r.id !== roundId ? r : {
      ...r, matches: r.matches.map(m => m.id === matchId ? { ...m, [field]: val } : m)
    });
    setLigaRounds(nr);
    persist({ input, mode, format, ligaRounds: nr });
  };

  const updLigaDate = (roundId, date) => {
    if (!isAdmin) return;
    const nr = ligaRounds.map(r => r.id !== roundId ? r : { ...r, date });
    setLigaRounds(nr);
    persist({ input, mode, format, ligaRounds: nr });
  };

  const createGroups = () => {
    const sh = shuffle(players);
    const gs = smartDistribute(sh, groupSize);
    const newMatches = gs.map(g => {
      const m = []; let id = 0;
      for (let i = 0; i < g.length; i++)
        for (let j = i + 1; j < g.length; j++)
          m.push({ id: id++, p1: g[i], p2: g[j], result: "", time: "", court: "" });
      return m;
    });
    setGroups(gs); setMatches(newMatches); setRounds([]); setExpandedGroups({}); setActiveTab("grupos");
    persist({ input, mode, format, groupSize, qpg, groups: gs, matches: newMatches, rounds: [] });
  };

  const upd = (gi, id, field, val) => {
    if (!isAdmin) return;
    const nm = matches.map((g, i) => i !== gi ? g : g.map(m => m.id === id ? { ...m, [field]: val } : m));
    setMatches(nm);
    persist({ input, mode, groupSize, qpg, groups, matches: nm, rounds });
  };

  const updKO = (ri, id, field, val) => {
    if (!isAdmin) return;
    const nr = rounds.map(r => r.map(m => ({ ...m })));
    const match = nr[ri].find(x => x.id === id);
    match[field] = val;
    if (field === "result" && val) {
      const { s1, s2 } = parseScore(val);
      if (s1 === 0 && s2 === 0) { setRounds(nr); persist({ input, mode, groupSize, qpg, groups, matches, rounds: nr }); return; }
      const winner = s1 > s2 ? match.p1 : match.p2;
      // Don't create next round if this is the final (only 1 real match in this round)
      const realMatches = nr[ri].filter(m => m.p1 !== "BYE" && m.p2 !== "BYE");
      if (realMatches.length > 1) {
        if (!nr[ri + 1]) nr[ri + 1] = [];
        const nextIndex = Math.floor(nr[ri].indexOf(match) / 2);
        if (!nr[ri + 1][nextIndex])
          nr[ri + 1][nextIndex] = { id: nextIndex, p1: "TBD", p2: "TBD", result: "", time: "", court: "" };
        if (nr[ri].indexOf(match) % 2 === 0) nr[ri + 1][nextIndex].p1 = winner;
        else nr[ri + 1][nextIndex].p2 = winner;
      }
    }
    setRounds(nr);
    persist({ input, mode, groupSize, qpg, groups, matches, rounds: nr });
  };

  const genKO = () => {
    // Collect qualifiers by position
    const byPos = [];
    let allThirds = [];
    groups.forEach((g, gi) => {
      const st = standings(g, matches[gi] || []);
      for (let p = 0; p < qpg; p++) {
        if (!byPos[p]) byPos[p] = [];
        if (st[p]) byPos[p].push({ player: st[p].player, groupIdx: gi, ...st[p] });
      }
      if (st[qpg]) allThirds.push({ ...st[qpg], groupIdx: gi });
    });

    const firsts  = byPos[0] || [];
    const seconds = byPos[1] || [];

    // Determine how many thirds qualify (fill to next power of 2)
    const totalQual = firsts.length + seconds.length;
    const size = nextPow2(totalQual);
    const thirdsNeeded = Math.min(size - totalQual, allThirds.length);
    allThirds.sort((a, b) => b.w - a.w || b.sdiff - a.sdiff);
    const qualThirds = allThirds.slice(0, thirdsNeeded);

    // Build seed label map
    const koSeeds = {};
    const posLabels = ['1º', '2º', '3º', '4º'];
    byPos.forEach((pos, pi) => {
      pos.forEach(p => {
        koSeeds[p.player] = `${posLabels[pi] || (pi+1)+'º'}${String.fromCharCode(65 + p.groupIdx)}`;
      });
    });
    qualThirds.forEach(p => {
      koSeeds[p.player] = `3º${String.fromCharCode(65 + p.groupIdx)}`;
    });

    // REGLA PRIORITARIA: Los terceros juegan SIEMPRE contra primeros (de distinto grupo)
    // Se emparejan con los mejores primeros disponibles
    const sortedFirsts = [...firsts].sort((a, b) => b.w - a.w || b.sdiff - a.sdiff);
    const usedFirstIdxs = new Set();
    const thirdsVsFirstsPairs = [];

    qualThirds.forEach(third => {
      for (let i = 0; i < sortedFirsts.length; i++) {
        if (!usedFirstIdxs.has(i) && sortedFirsts[i].groupIdx !== third.groupIdx) {
          thirdsVsFirstsPairs.push([sortedFirsts[i].player, third.player]);
          usedFirstIdxs.add(i);
          break;
        }
      }
    });

    // Primeros restantes (no usados contra terceros) juegan contra segundos (distinto grupo)
    const remainingFirsts = sortedFirsts.filter((_, i) => !usedFirstIdxs.has(i));
    let bestRotation = 1;
    if (seconds.length > 1) {
      for (let rot = 1; rot < seconds.length; rot++) {
        const rotated = [...seconds.slice(rot), ...seconds.slice(0, rot)];
        const valid = remainingFirsts.every((f, i) => !rotated[i] || rotated[i].groupIdx !== f.groupIdx);
        if (valid) { bestRotation = rot; break; }
      }
    }
    const rotatedSeconds = [...seconds.slice(bestRotation), ...seconds.slice(0, bestRotation)];

    // Construir bracket: primero cruces terceros-primeros, luego primeros-segundos, luego segundos sobrantes
    let bracket = [];
    thirdsVsFirstsPairs.forEach(([f, t]) => { bracket.push(f); bracket.push(t); });

    // Primeros restantes vs segundos (con rotación para evitar mismo grupo)
    const usedSecondIdxs = new Set();
    remainingFirsts.forEach((f, i) => {
      bracket.push(f.player);
      if (rotatedSeconds[i]) {
        bracket.push(rotatedSeconds[i].player);
        usedSecondIdxs.add(i);
      }
    });

    // Segundos sobrantes (cuando hay más segundos que primeros restantes) juegan entre sí
    const leftoverSeconds = rotatedSeconds.filter((_, i) => !usedSecondIdxs.has(i));
    for (let i = 0; i < leftoverSeconds.length; i += 2) {
      bracket.push(leftoverSeconds[i].player);
      if (leftoverSeconds[i + 1]) bracket.push(leftoverSeconds[i + 1].player);
    }

    // Si solo hay primeros (qpg=1) y sin nada más
    if (bracket.length === 0) bracket = firsts.map(f => f.player);

    const bracketFinal = buildBracketWithByes(bracket);

    const r0 = [];
    for (let i = 0; i < bracketFinal.length; i += 2) {
      const p1 = bracketFinal[i], p2 = bracketFinal[i + 1] ?? "BYE";
      const isByeMatch = p1 === "BYE" || p2 === "BYE";
      const autoWinner = p1 === "BYE" ? p2 : p2 === "BYE" ? p1 : null;
      r0.push({ id: i / 2, p1, p2, result: isByeMatch ? "BYE" : "", time: "", court: "", autoWinner: autoWinner || undefined });
    }

    const hasAuto = r0.some(m => m.autoWinner);
    let allRounds = [r0];
    if (hasAuto) {
      const r1 = Array.from({ length: Math.ceil(r0.length / 2) }, (_, ni) => ({
        id: ni, p1: "TBD", p2: "TBD", result: "", time: "", court: ""
      }));
      r0.forEach((m, idx) => {
        if (!m.autoWinner) return;
        const ni = Math.floor(idx / 2);
        if (idx % 2 === 0) r1[ni].p1 = m.autoWinner;
        else r1[ni].p2 = m.autoWinner;
      });
      allRounds = [r0, r1];
    }

    setRounds(allRounds); setKoSeeds(koSeeds); setActiveTab("cuadro");
    persist({ input, mode, format, groupSize, qpg, groups, matches, rounds: allRounds, koSeeds });
  };

  const totalGroupMatches = matches.flat().length;
  const playedGroupMatches = matches.flat().filter(m => m.result).length;
  const totalKOMatches = rounds.flat().length;
  const playedKOMatches = rounds.flat().filter(m => m.result).length;
  const lastRound = rounds[rounds.length - 1];
  const champion = lastRound?.length === 1 && lastRound[0].p1 !== "BYE" && lastRound[0].p2 !== "BYE"
    ? getWinner(lastRound[0]) : null;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px 16px 80px" }}>
      {showPwModal && (
        <PasswordModal
          correctPassword={tournamentAdminPassword}
          onSuccess={() => { setIsAdmin(true); setShowPwModal(false); showToast(t.adminActivated); }}
          onCancel={() => setShowPwModal(false)}
        />
      )}
      {toast && <Toast message={toast.msg} type={toast.type} />}

      {/* Header */}
      <div className="fade-up" style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
          <div>
            <button className="btn btn-ghost" style={{ fontSize: "0.78rem", padding: "4px 10px", marginBottom: "10px" }} onClick={onBack}>
              {t.backAll}
            </button>
            <h1 className="heading-xl" style={{ fontSize: "36px", lineHeight: 1 }}>
              {tournament.sport === "padel" ? "🏓" : "🎾"} {tournament.name.toUpperCase()}
            </h1>
            <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
              <span className="badge badge-muted">📅 {fmtDate(tournament.created_at)}</span>
              {players.length > 0 && <span className="badge badge-muted">{players.length} {unitLabelPlural}</span>}
              {groups.length > 0 && totalGroupMatches > 0 && (
                <span className="badge badge-green">{t.played(playedGroupMatches, totalGroupMatches)}</span>
              )}
              {champion && <span className="badge badge-yellow">🏆 {champion}</span>}
            </div>
          </div>

          {/* Admin toggle */}
          <div style={{ display: "flex", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "4px", gap: "4px", flexShrink: 0 }}>
            <button
              className={`btn ${!isAdmin ? "btn-secondary" : "btn-ghost"}`}
              style={{ padding: "6px 16px", fontSize: "0.82rem", border: "none" }}
              onClick={() => setIsAdmin(false)}
            >👁 {t.viewMode.replace("👁 ","")}</button>
            <button
              className={`btn ${isAdmin ? "btn-primary" : "btn-ghost"}`}
              style={{ padding: "6px 16px", fontSize: "0.82rem", border: "none" }}
              onClick={() => { if (isAdmin) return; setShowPwModal(true); }}
            >🔐 {t.adminMode.replace("🔐 ","")}</button>
          </div>
        </div>
      </div>

      {/* Config panel — admin only */}
      {isAdmin && (
        <div className="card fade-up fade-up-1" style={{ marginBottom: "20px" }}>
          <div className="card-header">
            <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t.config}</span>
            <div style={{ display: "flex", gap: "6px" }}>
              <span className={`badge ${isLiga ? "badge-green" : "badge-muted"}`}>{isLiga ? t.formatLiga : t.formatTorneo}</span>
              <span className={`badge ${isPareja ? "badge-yellow" : "badge-muted"}`}>{isPareja ? t.parejas : t.individual}</span>
            </div>
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {/* Players input */}
            <div>
              <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                {isPareja ? t.pairsLabel : t.playersLabel}
              </label>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                placeholder={isPareja ? t.pairsPlaceholder : t.playersPlaceholder}
                rows={3} style={{ resize: "vertical" }} />
              {players.length > 0 && (
                <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {players.map((p, i) => (
                    <span key={i} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "999px", padding: "2px 10px", fontSize: "0.8rem", color: "var(--text-dim)" }}>
                      {isPareja ? "👥" : "👤"} {p}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {isLiga ? (
              <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                <button className="btn btn-primary" disabled={players.length < 2} onClick={createLiga}>{t.generateLiga}</button>
                {ligaRounds.length > 0 && <span className="badge badge-green">{allLigaMatches.filter(m => m.result).length}/{allLigaMatches.length} {t.matches}</span>}
              </div>
            ) : (
              <>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <div style={{ flex: 1, minWidth: "130px" }}>
                    <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                      {isPareja ? t.pairGroupSize : t.groupSize}
                    </label>
                    <select value={groupSize} onChange={e => setGroupSize(+e.target.value)}>
                      <option value={3}>3 {t.perGroup}</option>
                      <option value={4}>4 {t.perGroup}</option>
                      <option value={5}>5 {t.perGroup}</option>
                    </select>
                  </div>
                  <div style={{ flex: 1, minWidth: "130px" }}>
                    <label style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>{t.qualify}</label>
                    <select value={qpg} onChange={e => setQpg(+e.target.value)}>
                      <option value={1}>1 {isPareja ? t.pair : t.player}</option>
                      <option value={2}>2 {isPareja ? t.pairs : t.players}</option>
                      <option value={3}>3 {isPareja ? t.pairs : t.players}</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end", gap: "8px", flexWrap: "wrap" }}>
                    <button className="btn btn-secondary" disabled={players.length < 2} onClick={createGroups}>{t.generateGroups}</button>
                    <button className="btn btn-primary" disabled={groups.length === 0} onClick={genKO}>{t.generateKO}</button>
                  </div>
                </div>
                {players.length >= 2 && (() => {
                  const preview = groupPreviewText(players.length, groupSize);
                  return preview ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "10px 14px" }}>
                      <span style={{ fontSize: "1rem" }}>📊</span>
                      <span style={{ fontSize: "0.82rem", color: "var(--text-dim)" }}>
                        {t.previewText(players.length, isPareja ? t.pairs : t.players)}<strong style={{ color: "var(--green)" }}>{preview}</strong>
                      </span>
                    </div>
                  ) : null;
                })()}
              </>
            )}
          </div>
        </div>
      )}

      {/* Liga view */}
      {isLiga && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Standings */}
          {ligaRounds.length > 0 && (
            <div className="card fade-up">
              <div className="card-header">
                <span style={{ fontWeight: 700 }}>{t.ligaTitle}</span>
                <span className="badge badge-green">
                  {allLigaMatches.filter(m => m.result).length}/{allLigaMatches.length} {t.matches}
                </span>
              </div>
              <div className="card-body">
                <LigaStandings players={players} matches={allLigaMatches} />
              </div>
            </div>
          )}

          {/* Jornadas */}
          {ligaRounds.map((round, ri) => (
              <JornadaCard
                key={round.id}
                round={round}
                ri={ri}
                isAdmin={isAdmin}
                onUpdate={(matchId, field, val) => updLiga(round.id, matchId, field, val)}
                onDateChange={(date) => updLigaDate(round.id, date)}
                t={t}
              />
          ))}

          {ligaRounds.length === 0 && (
            <div className="fade-up" style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: "48px", opacity: 0.35, marginBottom: "16px" }}>📋</div>
              <div style={{ fontWeight: 600, marginBottom: "6px" }}>{t.noLigaMatches}</div>
              <div style={{ fontSize: "0.85rem" }}>{isAdmin ? t.noLigaAdmin : t.noGroupsView}</div>
            </div>
          )}
        </div>
      )}

      {/* Torneo: Tabs */}
      {!isLiga && groups.length > 0 && (
        <div className="fade-up fade-up-2" style={{ display: "flex", gap: "4px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", padding: "4px", marginBottom: "20px", width: "fit-content" }}>
          {[["grupos", t.groups], ...(rounds.length > 0 ? [["cuadro", t.bracket]] : [])].map(([tab, label]) => (
            <button key={tab} className={`btn ${activeTab === tab ? "btn-primary" : "btn-ghost"}`}
              style={{ padding: "7px 18px", fontSize: "0.88rem", border: "none" }}
              onClick={() => setActiveTab(tab)}>{label}</button>
          ))}
        </div>
      )}

      {/* Groups tab */}
      {activeTab === "grupos" && groups.map((g, gi) => {
        const st = standings(g, matches[gi] || []);
        const played = (matches[gi] || []).filter(m => m.result).length;
        const total = (matches[gi] || []).length;
        const isOpen = expandedGroups[gi] !== false;
        return (
          <div className="card fade-up" key={gi} style={{ marginBottom: "16px", animationDelay: `${gi * 0.07}s` }}>
            <div className="card-header" style={{ cursor: "pointer" }}
              onClick={() => setExpandedGroups(p => ({ ...p, [gi]: !isOpen }))}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="heading-xl" style={{ fontSize: "22px", color: "var(--green)" }}>{String.fromCharCode(65 + gi)}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem" }}>{t.group} {String.fromCharCode(65 + gi)}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{g.join(" · ")}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className={`badge ${played === total && total > 0 ? "badge-green" : "badge-muted"}`}>{played}/{total} {played === 1 && total === 1 ? t.match : t.matches}</span>
                <span style={{ color: "var(--text-muted)", display: "inline-block", transform: isOpen ? "rotate(0)" : "rotate(-90deg)", transition: "transform 0.2s" }}>▼</span>
              </div>
            </div>
            {isOpen && (
              <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {(matches[gi] || []).map(m => (
                  <MatchCard key={m.id} match={m} isAdmin={isAdmin} onChange={(f, v) => upd(gi, m.id, f, v)} />
                ))}
                <hr className="divider" style={{ margin: "4px 0" }} />
                <StandingsTable st={st} qpg={qpg} />
              </div>
            )}
          </div>
        );
      })}

      {/* KO tab */}
      {activeTab === "cuadro" && rounds.length > 0 && (
        <div className="card fade-up" style={{ marginBottom: "16px" }}>
          <div className="card-header">
            <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t.knockoutTitle}</span>
            {(() => {
              const realMatches = rounds.flat().filter(m => m.p1 !== "BYE" && m.p2 !== "BYE");
              const played = realMatches.filter(m => m.result).length;
              const total = realMatches.length;
              return total > 0 ? (
                <span className={`badge ${played === total ? "badge-green" : "badge-yellow"}`}>
                  {t.played(played, total)}
                </span>
              ) : null;
            })()}
          </div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {rounds.map((round, ri) => {
              const realCount = round.filter(m => m.p1 !== "BYE" && m.p2 !== "BYE").length;
              // Si toda la ronda son BYEs (caso extremo), no la mostramos
              if (realCount === 0) return null;
              return (
                <div key={ri}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <span className="heading-xl" style={{ fontSize: "18px", color: "var(--green)" }}>
                      {getRoundName(round.length, lang).toUpperCase()}
                    </span>
                    <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
                    <span className="badge badge-muted">
                      {realCount} {realCount === 1 ? t.match : t.matches}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {round.map((m, mi) => (
                      <MatchCard key={mi} match={m}
                        isAdmin={isAdmin && m.p1 !== "TBD" && m.p2 !== "TBD" && m.p1 !== "BYE" && m.p2 !== "BYE"}
                        onChange={(f, v) => updKO(ri, m.id, f, v)}
                        seeds={koSeeds} />
                    ))}
                  </div>
                </div>
              );
            })}
            {champion && (
              <div style={{
                background: "linear-gradient(135deg, rgba(126,202,60,0.15), rgba(126,202,60,0.05))",
                border: "1px solid rgba(126,202,60,0.4)", borderRadius: "var(--radius)",
                padding: "28px", textAlign: "center", animation: "pulse-green 2s infinite"
              }}>
                <div style={{ fontSize: "44px", marginBottom: "8px" }}>🏆</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>{t.champion}</div>
                <div className="heading-xl" style={{ fontSize: "40px", color: "var(--green)", marginTop: "6px" }}>{champion.toUpperCase()}</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Empty state — torneo only */}
      {!isLiga && groups.length === 0 && (
        <div className="fade-up fade-up-3" style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
          <div style={{ fontSize: "48px", opacity: 0.35, marginBottom: "16px" }}>🎾</div>
          <div style={{ fontWeight: 600, marginBottom: "6px" }}>{t.noGroups}</div>
          <div style={{ fontSize: "0.85rem" }}>
            {isAdmin ? t.noGroupsAdmin : t.noGroupsView}
          </div>
          {!isAdmin && (
            <button className="btn btn-secondary" style={{ marginTop: "16px" }}
              onClick={() => setShowPwModal(true)}>
              {t.activateAdmin}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Club Screen ───────────────────────────────────────────── */
function ClubScreen({ clubName, tournaments, onBack, onLoad, onNew }) {
  const lang = useLang();
  const [viewMode, setViewMode] = useState("list");

  const getChampion = (state) => {
    if (!state?.rounds?.length) return null;
    const last = state.rounds[state.rounds.length - 1];
    return last?.length === 1 ? getWinner(last[0]) : null;
  };

  const getProgress = (tr) => tournamentProgress(tr);

  const active = tournaments.filter(tr => getProgress(tr) < 100);
  const done = tournaments.filter(tr => getProgress(tr) === 100);

  return (
    <div style={{ maxWidth: "680px", margin: "0 auto", padding: "32px 16px 80px" }}>
      {/* Header */}
      <div className="fade-up" style={{ marginBottom: "28px" }}>
        <button className="btn btn-ghost" style={{ fontSize: "0.78rem", padding: "4px 10px", marginBottom: "14px" }} onClick={onBack}>
          ← {lang === "en" ? "All clubs" : "Todos los clubs"}
        </button>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span style={{ fontSize: "1.4rem" }}>📍</span>
              <h1 className="heading-xl" style={{ fontSize: "30px", lineHeight: 1 }}>{clubName.toUpperCase()}</h1>
            </div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="badge badge-muted">{tournaments.length} {lang === "en" ? "tournaments" : "torneos"}</span>
              {active.length > 0 && <span className="badge badge-yellow">🟡 {active.length} {lang === "en" ? "active" : "activos"}</span>}
              {done.length > 0 && <span className="badge badge-green">✅ {done.length} {lang === "en" ? "finished" : "finalizados"}</span>}
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.88rem" }} onClick={onNew}>
              + {lang === "en" ? "New" : "Nuevo"}
            </button>
            <button
              className={`btn ${viewMode === "map" ? "btn-primary" : "btn-secondary"}`}
              style={{ padding: "8px 14px", fontSize: "1rem" }}
              onClick={() => setViewMode(v => v === "map" ? "list" : "map")}
            >🗺</button>
          </div>
        </div>
      </div>

      {/* Map */}
      {viewMode === "map" && (
        <div className="fade-up" style={{ marginBottom: "20px" }}>
          <MapView tournaments={tournaments} onLoad={onLoad} />
        </div>
      )}

      {/* Active tournaments */}
      {viewMode === "list" && active.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <span style={{ fontSize: "0.72rem", color: "var(--yellow)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              🟡 {lang === "en" ? "Active" : "Activos"}
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {active.map((tr, i) => (
              <TournamentCard key={tr.id} tr={tr} i={i} onLoad={onLoad} showLocation={false} />
            ))}
          </div>
        </div>
      )}

      {/* Finished tournaments */}
      {viewMode === "list" && done.length > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              ✅ {lang === "en" ? "Finished" : "Finalizados"}
            </span>
            <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {done.map((tr, i) => (
              <TournamentCard key={tr.id} tr={tr} i={i} onLoad={onLoad} showLocation={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Tournament Card (shared) ──────────────────────────────── */
function TournamentCard({ tr, i, onLoad, onDelete, showLocation = true }) {
  const lang = useLang();
  const t = T[lang];

  const getChampion = (state) => {
    if (!state?.rounds?.length) return null;
    const last = state.rounds[state.rounds.length - 1];
    return last?.length === 1 ? getWinner(last[0]) : null;
  };

  const champion = getChampion(tr.state);
  const playerCount = (tr.state?.input || "").split(",").filter(s => s.trim()).length;
  const isLiga = tr.state?.format === "liga";

  const progress = tournamentProgress(tr);

  const ligaTotal = isLiga ? flatLigaMatches(tr.state?.ligaRounds || []).length : 0;
  const ligaDone = isLiga ? flatLigaMatches(tr.state?.ligaRounds || []).filter(m => m.result).length : 0;

  return (
    <div className="card fade-up" style={{ animationDelay: `${i * 0.05}s`, cursor: "pointer" }} onClick={() => onLoad(tr)}>
      <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{ fontSize: "28px", flexShrink: 0 }}>{tr.sport === "padel" ? "🏓" : "🎾"}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "4px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            {tr.name}
            {champion && <span className="badge badge-yellow">🏆 {champion}</span>}
            {tr.state?.mode === "parejas" && <span className="badge badge-muted">👥 {t.pairs}</span>}
            {isLiga && <span className="badge badge-green">📋 Liga</span>}
          </div>
          {showLocation && tr.location && (
            <div style={{ fontSize: "0.8rem", color: "var(--green)", marginBottom: "4px" }}>📍 {tr.location}</div>
          )}
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <span>{t.date} {fmtDate(tr.created_at)}</span>
            {playerCount > 0 && <span>👤 {playerCount} {tr.state?.mode === "parejas" ? t.pairs : t.players}</span>}
            {isLiga && ligaTotal > 0 && (
              <span style={{ color: ligaDone === ligaTotal ? "var(--green)" : "var(--text-muted)" }}>
                🎾 {ligaDone}/{ligaTotal} {lang === "en" ? "matches" : "partidos"}
              </span>
            )}
          </div>
          {progress > 0 && (
            <div style={{ marginTop: "8px", background: "var(--border)", borderRadius: "999px", height: "3px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: progress === 100 ? "var(--green)" : "var(--green-dim)", borderRadius: "999px" }} />
            </div>
          )}
        </div>
        {onDelete && (
          <button className="btn btn-ghost"
            style={{ padding: "6px 10px", color: "var(--red)", borderColor: "transparent", flexShrink: 0, fontSize: "1rem" }}
            onClick={e => { e.stopPropagation(); onDelete(tr); }}
            title={t.deleteTournament}>🗑</button>
        )}
      </div>
    </div>
  );
}

/* ─── Root ──────────────────────────────────────────────────── */
const GLOBAL_ADMIN_PW = import.meta.env.VITE_ADMIN_PASSWORD || "admin1234";

export default function App() {
  const [screen, setScreen] = useState("list");     // list | club | new | tournament
  const [current, setCurrent] = useState(null);     // current tournament
  const [currentClub, setCurrentClub] = useState(null); // { name, tournaments[] }
  const [lang, setLang] = useState(() => localStorage.getItem("torneypro_lang") || "es");
  const [globalAdmin, setGlobalAdmin] = useState(() => sessionStorage.getItem("torneypro_admin") === "1");
  const [showGlobalPw, setShowGlobalPw] = useState(false);

  const changeLang = (fn) => {
    setLang(prev => {
      const next = typeof fn === "function" ? fn(prev) : fn;
      localStorage.setItem("torneypro_lang", next);
      return next;
    });
  };

  const handleNew = () => {
    if (globalAdmin) { setScreen("new"); return; }
    setShowGlobalPw(true);
  };

  const openTournament = (tr) => {
    setCurrent(tr);
    setScreen("tournament");
  };

  const openClub = (name, tournaments) => {
    setCurrentClub({ name, tournaments });
    setScreen("club");
  };

  const backFromTournament = () => {
    setCurrent(null);
    // If we came from a club screen, go back there
    if (currentClub) { setScreen("club"); }
    else { setScreen("list"); }
  };

  return (
    <LangContext.Provider value={lang}>
      <LangToggle lang={lang} setLang={changeLang} />
      {showGlobalPw && (
        <PasswordModal
          correctPassword={GLOBAL_ADMIN_PW}
          onSuccess={() => {
            sessionStorage.setItem("torneypro_admin", "1");
            setGlobalAdmin(true);
            setShowGlobalPw(false);
            setScreen("new");
          }}
          onCancel={() => setShowGlobalPw(false)}
        />
      )}
      {screen === "list" && (
        <TournamentList
          onNew={handleNew}
          onLoad={openTournament}
          onOpenClub={openClub}
        />
      )}
      {screen === "club" && currentClub && (
        <ClubScreen
          clubName={currentClub.name}
          tournaments={currentClub.tournaments}
          onBack={() => { setCurrentClub(null); setScreen("list"); }}
          onLoad={openTournament}
          onNew={handleNew}
        />
      )}
      {screen === "new" && (
        <NewTournamentForm
          onBack={() => setScreen(currentClub ? "club" : "list")}
          onCreated={(tr) => { openTournament(tr); }}
        />
      )}
      {screen === "tournament" && current?.state?.format === "equipos" && (
        <EquiposTournamentApp tournament={current} onBack={backFromTournament} />
      )}
      {screen === "tournament" && current?.state?.format !== "equipos" && (
        <TournamentApp tournament={current} onBack={backFromTournament} />
      )}
    </LangContext.Provider>
  );
}
