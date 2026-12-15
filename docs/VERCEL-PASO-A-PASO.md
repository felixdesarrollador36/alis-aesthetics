# Publicar en Vercel (paso a paso)

Vercel aloja el **sitio React**. La **API Laravel** va en **Render** (gratis con límites) y una **MySQL gratis** en la nube. Sin API, la web se ve pero el catálogo y las citas no cargan.

Orden recomendado: **GitHub → MySQL → Render (API) → Vercel (web)**.

---

## Paso 0 — Requisitos

- Cuenta [GitHub](https://github.com) (gratis)
- Cuenta [Vercel](https://vercel.com) (gratis, “Continue with GitHub”)
- Cuenta [Render](https://render.com) (gratis)
- MySQL en la nube: [Aiven](https://aiven.io) free trial / plan MySQL, o [FreeDB](https://freedb.tech) (solo para pruebas)

---

## Paso 1 — Subir el código a GitHub (sin `.env`)

En PowerShell, desde la carpeta del proyecto:

```powershell
cd "c:\Users\Felix Lora\Desktop\Paginas webs\pagina web de alis"
git init -b main
git add -A
git status   # comprueba que NO aparezca backend\.env
git commit -m "Alis Aesthetics: plataforma web inicial"
```

En GitHub: **New repository** → nombre `alis-aesthetics` → sin README → copia la URL.

```powershell
git remote add origin https://github.com/TU_USUARIO/alis-aesthetics.git
git push -u origin main
```

El `.gitignore` ya excluye `.env`, `vendor/` y `node_modules/`.

---

## Paso 2 — Base de datos MySQL en la nube

1. Crea un servicio **MySQL** (Aiven u otro).
2. Anota: `host`, `port`, `database`, `user`, `password`.
3. Crea la base vacía si hace falta.

---

## Paso 3 — API en Render

1. [dashboard.render.com](https://dashboard.render.com) → **New** → **Blueprint** o **Web Service**.
2. Conecta el repo de GitHub.
3. Si usas `render.yaml` en la raíz, Render detecta el blueprint.
4. Si creas el servicio a mano:
   - **Root Directory:** `backend`
   - **Runtime:** Docker
   - **Plan:** Free
5. Variables de entorno (Environment):

| Variable | Valor |
|----------|--------|
| `APP_KEY` | genera con `php artisan key:generate --show` en local |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_URL` | `https://alis-aesthetics-api.onrender.com` (tu URL real) |
| `FRONTEND_URL` | lo pones después del Paso 4 (URL de Vercel) |
| `DB_CONNECTION` | `mysql` |
| `DB_HOST` | host de tu MySQL |
| `DB_PORT` | `3306` (o el que te den) |
| `DB_DATABASE` | nombre de la base |
| `DB_USERNAME` | usuario |
| `DB_PASSWORD` | contraseña |
| `SESSION_DRIVER` | `cookie` |
| `CACHE_STORE` | `file` |

6. **Deploy**. Cuando termine, abre en el navegador:

   `https://TU-API.onrender.com/api/v1/business`

   Debe responder JSON.

7. Una sola vez, en Render → **Shell**:

   ```bash
   php artisan db:seed --force --class=AlisPlatformSeeder
   ```

---

## Paso 4 — Frontend en Vercel

1. [vercel.com/new](https://vercel.com/new) → importa el repo `alis-aesthetics`.
2. Configura el proyecto:

| Campo | Valor |
|-------|--------|
| **Framework Preset** | Vite |
| **Root Directory** | `frontend` (Edit → selecciona carpeta `frontend`) |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

3. **Environment Variables** (antes de Deploy):

| Name | Value |
|------|--------|
| `VITE_API_BASE_URL` | `https://TU-API.onrender.com/api/v1` |

4. **Deploy**.

5. Copia tu URL, por ejemplo: `https://alis-aesthetics.vercel.app`

6. Vuelve a **Render** y actualiza `FRONTEND_URL` con esa URL de Vercel → **Redeploy** la API.

---

## Paso 5 — Probar con la clienta

- Sitio: `https://tu-proyecto.vercel.app`
- Checkout: `https://tu-proyecto.vercel.app/checkout/euro-facial`
- Admin: `https://tu-proyecto.vercel.app/admin/login`

**Notas:**

- Plan free de Render: la API puede tardar ~1 min en despertar si nadie la usa.
- Cambia la contraseña del admin tras el primer login.
- El logo oficial va en `frontend/public/` cuando tengas el PDF.

---

## Despliegue alternativo solo con CLI

Con cuenta Vercel en GitHub:

```powershell
cd frontend
npx vercel login
npx vercel --prod
```

Añade `VITE_API_BASE_URL` en el dashboard de Vercel → Settings → Environment Variables y vuelve a desplegar.

---

## Resumen

```
Cliente → Vercel (React)
           ↓ VITE_API_BASE_URL
         Render (Laravel /api/v1)
           ↓
         MySQL (nube)
```