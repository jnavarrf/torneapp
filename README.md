# 🏆 TorneoPro

Gestión de torneos de tenis y pádel con fase de grupos, eliminación directa y persistencia en Supabase.

---

## ⚡ Setup rápido

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear tabla en Supabase

En tu proyecto de Supabase ve a **SQL Editor** y ejecuta:

```sql
create table tournaments (
  id         uuid default gen_random_uuid() primary key,
  name       text not null,
  sport      text default 'tenis',
  created_at timestamptz default now(),
  state      jsonb not null default '{}'::jsonb
);

-- Permitir lectura/escritura pública (ajusta según necesites)
alter table tournaments enable row level security;

create policy "Acceso público"
  on tournaments for all
  using (true)
  with check (true);
```

### 3. Configurar variables de entorno

Copia `.env.example` a `.env` y rellena:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
VITE_ADMIN_PASSWORD=tu_contraseña_segura
```

Consigue `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en:
**Supabase Dashboard → Project → Settings → API**

### 4. Arrancar en local

```bash
npm run dev
```

### 5. Build para producción

```bash
npm run build
```

---

## 🚀 Despliegue en Netlify

### Opción A — Arrastrar la carpeta `dist/`

1. `npm run build`
2. Ve a [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
3. Arrastra la carpeta `dist/` al área de drop
4. En **Site configuration → Environment variables** añade las 3 variables del `.env`

### Opción B — Conectar repositorio GitHub (recomendado)

1. Sube el proyecto a GitHub
2. En Netlify → **Add new site → Import from Git**
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Añade las variables de entorno en **Site configuration → Environment variables**

> ⚠️ **Nunca subas el archivo `.env` a Git.** Está en `.gitignore` por defecto.

---

## 🔐 Contraseña Admin

La contraseña se configura con `VITE_ADMIN_PASSWORD`. Por defecto es `admin1234`.

**Importante:** al estar en el frontend, es seguridad básica (protege contra usuarios casuales). Para producción seria considera autenticación con Supabase Auth.

---

## 🧩 Funcionalidades

- 📋 Historial de torneos guardado en Supabase
- 🎲 Generación aleatoria de grupos (3, 4 o 5 jugadores)
- 📊 Clasificación en tiempo real con victorias, derrotas y diferencia de games
- 🏆 Cuadro de eliminación directa con avance automático
- 💾 Auto-guardado cada vez que se introduce un resultado
- 🔐 Modo Admin protegido con contraseña
- 📱 Diseño responsive
