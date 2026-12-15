# GABMIND

App de estudio para el SERUMS. Se publica gratis en GitHub Pages y guarda todo en tu cuenta de Supabase (plan gratis).

**Abrir la app:** https://gabriela-02-sv.github.io/Gabmind/

## Cómo subir PDF nuevos
1. Abre la app en tu computadora e inicia sesión.
2. Ve a **Mi nube → Archivos** y toca **Subir archivo** (o arrastra el PDF).
3. Opcional: ponle nombre y etiqueta (ej. "Neumología") y toca **Guardar en mi nube**.
- Máximo **50 MB por archivo** y **1 GB en total**. Si pesa más, en PowerPoint usa *Archivo → Exportar → PDF → Tamaño mínimo*.
- Los PPT se guardan solo para descargar. Para verlos en la app, expórtalos antes a PDF.

## Infografías, resúmenes y flash cards
Pídelas en el chat con Claude. Claude las guarda directo en tu cuenta y aparecen solas en **Mi nube → Infografías y resúmenes**.

## Instalar en el celular o tablet
Abre el link en Safari (iPhone/iPad) o Chrome (Android) → **Compartir / menú → Agregar a pantalla de inicio**.

## Pasos manuales que te tocan
- **Una vez al mes:** en Mi nube toca **Exportar mis datos** y guarda el .zip en Drive o en una USB. El plan gratis no tiene copias de seguridad útiles.
- Si cambias de correo o contraseña, hazlo desde la pantalla de inicio de sesión ("Olvidé mi contraseña").

## Si la app falla
- **Dice que no hay conexión o no carga tus cosas:** revisa tu internet y recarga. Si sigue, entra a https://supabase.com/dashboard y mira si tu proyecto **gabmind** dice *Paused*.
- **Si el proyecto se pausó** (pasa tras 1 semana sin uso en el plan gratis; este repositorio tiene un "latido" automático dos veces por semana para evitarlo):
  1. Entra a https://supabase.com/dashboard e inicia sesión.
  2. Abre el proyecto **gabmind** y toca **Restore project** (Restaurar).
  3. Espera unos minutos hasta que diga *Healthy*, y vuelve a abrir la app. No se pierde nada.
- **Error 402 / "límite excedido":** te pasaste del plan gratis (por ejemplo, 5 GB de descargas al mes). Se arregla solo al empezar el siguiente mes; mientras, borra archivos grandes que no uses.
- **La página de GitHub no abre:** revisa en *Settings → Pages* del repositorio que siga activa con la rama `main`.

## Seguridad
- Cada tabla tiene Row Level Security: solo tu usuario ve sus filas. El bucket de archivos es privado y los archivos se abren con enlaces firmados que vencen en 5 minutos.
- En la app solo va la clave **anon / publishable** (es pública por diseño). Nunca pongas aquí la clave `service_role`.
- El esquema completo está en `supabase/schema.sql`.
