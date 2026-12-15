# Publicar gratis para que el cliente vea la página

Tienes **dos caminos**: uno **rápido (hoy)** y otro **24/7 (siempre encendido)**.

---

## Opción 1 — Enlace público en minutos (recomendado para empezar)

**Cloudflare Tunnel** expone tu PC como URL `https://….trycloudflare.com` sin pagar nada.

### Requisitos en tu computadora

1. MySQL de XAMPP encendido.
2. API Laravel: `cd backend` → `php artisan serve --port=8000`
3. Web: `cd frontend` → `npm run dev`
4. Túnel (en otra terminal):

```powershell
cloudflared tunnel --url http://127.0.0.1:5173
```

Copia la URL `https://xxxx.trycloudflare.com` y envíasela a la clienta por WhatsApp.

### Importante

- El enlace **solo funciona mientras tu PC esté encendida** y corran MySQL + los dos servidores + el túnel.
- Es **gratis** y sirve perfecto para revisiones de diseño y flujo de reserva.

---

## Opción 2 — Siempre online (plan gratuito con límites)

Separas **sitio** y **API**:

| Parte | Servicio gratis | Notas |
|-------|-----------------|-------|
| Frontend (React) | [Vercel](https://vercel.com) o [Netlify](https://netlify.com) | Build: `cd frontend` → `npm run build`, carpeta `dist` |
| API (Laravel) | [Render](https://render.com) | Plan free: se **duerme** tras inactividad (~1 min al despertar) |
| Base de datos | MySQL en [Aiven](https://aiven.io) (trial) o tu XAMPP solo en opción 1 | Render no da MySQL gratis; hace falta MySQL en la nube o cambiar a Postgres más adelante |

### Frontend en Vercel

1. Crea cuenta en Vercel y conecta el proyecto (GitHub o sube la carpeta `frontend`).
2. **Root directory:** `frontend`
3. **Build command:** `npm run build`
4. **Output:** `dist`
5. Variable de entorno:
   - `VITE_API_BASE_URL` = `https://TU-API.onrender.com/api/v1`

### API en Render

1. Web Service → repositorio con carpeta `backend`.
2. Runtime: Docker o PHP (build: `composer install --no-dev`, start: `php artisan serve --host 0.0.0.0 --port $PORT`).
3. Variables: `APP_KEY`, `APP_URL`, `DB_*`, `SANCTUM_STATEFUL_DOMAINS`, `FRONTEND_URL` (dominio de Vercel).
4. Tras el deploy: `php artisan migrate --force --seed` (consola de Render o script de release).

### CORS

En `backend/.env` de producción:

```
FRONTEND_URL=https://tu-proyecto.vercel.app
```

(Publica/configura CORS en Laravel para ese dominio.)

---

## Qué enviar a la clienta

- Enlace del túnel **o** URL de Vercel.
- Admin (solo para ella): `/admin/login` — cambiar contraseña por defecto.
- Aclarar que contenido (logo, textos del plan, promos) sigue pendiente de su aprobación.

---

## No recomendado para este stack

- Hosting PHP compartido sin Composer/MySQL 8.
- Subir solo el frontend sin API (el catálogo y las citas no funcionarían).