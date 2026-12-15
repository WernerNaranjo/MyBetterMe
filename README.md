# MyBetterMe

MyBetterMe es una aplicación de seguimiento de hábitos. El frontend usa React y Vite. La API usa ASP.NET Core y el registro de usuarios y los datos se guardan en Supabase.

## Ejecutar en VS Code en Windows

Abre la carpeta raíz del repositorio en Visual Studio Code y usa terminales de PowerShell. Necesitas el SDK de .NET 9 y Node.js 24 LTS con npm. Para la opción de Supabase local también necesitas Docker Desktop en ejecución.

- [SDK de .NET 9](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js](https://nodejs.org/en/download)
- [Supabase local y requisitos de Docker](https://supabase.com/docs/guides/local-development/cli/getting-started)

### 1. Preparar Supabase

Para trabajar sin una cuenta de Supabase, abre Docker Desktop y ejecuta estos comandos desde la raíz del repositorio.

```powershell
docker version
npx.cmd supabase start
npx.cmd supabase status
```

El primer arranque aplica la migración en `supabase/migrations` y crea las tablas, las reglas de acceso y seis categorías iniciales. Usa la URL de **Project URL** (normalmente `http://127.0.0.1:54321`) y la **Publishable key** o la **anon key** que muestre el CLI. La configuración local permite crear cuentas de prueba sin confirmación de correo.

Si prefieres un Supabase en la nube, crea un proyecto nuevo y ejecuta el contenido de [la migración](supabase/migrations/20261215000000_mybetterme.sql) una vez en su SQL Editor. Copia la URL del proyecto y la clave publicable. Para probar el registro con confirmación de correo, configura `http://localhost:5173` como **Site URL** en Authentication. [Configuración de Auth](https://supabase.com/docs/guides/auth/general-configuration)

La migración reconstruye el esquema a partir del código y empieza con usuarios y hábitos vacíos. Para recuperar datos de la instancia anterior se necesita una copia de seguridad o acceso a esa instancia.

### 2. Configurar la conexión

Desde la raíz, crea los archivos locales a partir de las plantillas si aún no existen.

```powershell
if (!(Test-Path .\mybetterme-project\.env.local)) {
    Copy-Item .\mybetterme-project\.env.example .\mybetterme-project\.env.local
}
if (!(Test-Path .\mybetterme-backend\Api\.env)) {
    Copy-Item .\mybetterme-backend\Api\.env.example .\mybetterme-backend\Api\.env
}
```

En `mybetterme-project/.env.local`, completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. Deja `VITE_API_URL=http://localhost:7117` para el arranque local.

En `mybetterme-backend/Api/.env`, agrega `Supabase__Url` y `Supabase__AnonKey` con la misma URL y clave pública. Si el archivo ya contiene otras variables, basta con agregar estas dos. Usa la clave publicable o `anon` en ambos archivos. [Claves de Supabase](https://supabase.com/docs/guides/getting-started/api-keys)

### 3. Compilar y arrancar

Inicia la API en la primera terminal, desde la raíz.

```powershell
Set-Location .\mybetterme-backend\Api
dotnet run --launch-profile http --artifacts-path ..\..\artifacts
```

`dotnet run` restaura y compila la API. Puedes abrir [Swagger](http://localhost:7117/swagger) o comprobar que responde con `Invoke-RestMethod http://localhost:7117/health`.

Inicia el frontend en una segunda terminal, también desde la raíz.

```powershell
Set-Location .\mybetterme-project
npm.cmd ci
npm.cmd run dev
```

Abre [MyBetterMe](http://localhost:5173), selecciona **Registrarme** y crea una cuenta de prueba. Desde el panel puedes crear, editar, completar y eliminar un hábito. Para comprobar que quedó guardado, recarga el panel. Si usas Supabase local, puedes detenerlo al terminar con `npx.cmd supabase stop` desde la raíz.

### Compilación y pruebas sin iniciar los servidores

Ejecuta estos comandos desde la raíz del repositorio.

```powershell
dotnet build .\mybetterme.sln --artifacts-path .\artifacts
Set-Location .\mybetterme-project
npm.cmd ci
npm.cmd run build
npm.cmd test
```

Los recordatorios de MyBetterMe se envían manualmente mediante `POST /api/Recordatorio/enviar` para la cuenta autenticada. Configura `APP_EMAIL` y `APP_PASSWORD` en el `.env` de la API si vas a probar ese envío.

## Integrantes

- Paula Camacho González
- Werner Naranjo Navarro
- Valeria Rodríguez Ramírez
