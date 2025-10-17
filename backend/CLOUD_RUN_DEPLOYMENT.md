# Despliegue del Backend a Google Cloud Run

Esta guía te ayudará a desplegar el backend FastAPI en Google Cloud Run.

## Requisitos Previos

1. **Google Cloud CLI (gcloud)** instalado
2. **Cuenta de Google Cloud** (puedes usar la misma de Firebase)
3. **Docker** (opcional, Cloud Run puede construir por ti)

## Paso 1: Instalar Google Cloud CLI

Si no tienes gcloud instalado:

### Windows
Descarga el instalador:
https://cloud.google.com/sdk/docs/install#windows

O usando PowerShell:
```powershell
(New-Object Net.WebClient).DownloadFile("https://dl.google.com/dl/cloudsdk/channels/rapid/GoogleCloudSDKInstaller.exe", "$env:Temp\GoogleCloudSDKInstaller.exe")
& $env:Temp\GoogleCloudSDKInstaller.exe
```

### macOS
```bash
curl https://sdk.cloud.google.com | bash
```

### Linux
```bash
curl https://sdk.cloud.google.com | bash
```

## Paso 2: Autenticación y Configuración

1. **Login en Google Cloud**:
```bash
gcloud auth login
```

2. **Configurar el proyecto**:
```bash
gcloud config set project jumpaitechnologies
```

3. **Habilitar APIs necesarias**:
```bash
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable artifactregistry.googleapis.com
```

## Paso 3: Desplegar a Cloud Run

Desde la carpeta `backend/`, ejecuta:

### Opción A: Despliegue Automático (Recomendado)

```bash
gcloud run deploy jump-ai-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

Este comando:
- Construye la imagen Docker automáticamente
- La sube a Artifact Registry
- Despliega el servicio en Cloud Run
- Permite acceso público (sin autenticación)

### Opción B: Despliegue Manual con Docker

1. **Construir la imagen**:
```bash
docker build -t gcr.io/jumpaitechnologies/jump-ai-backend .
```

2. **Subir a Container Registry**:
```bash
docker push gcr.io/jumpaitechnologies/jump-ai-backend
```

3. **Desplegar**:
```bash
gcloud run deploy jump-ai-backend \
  --image gcr.io/jumpaitechnologies/jump-ai-backend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Opción C: Usar el script de despliegue

```bash
chmod +x deploy-cloudrun.sh
./deploy-cloudrun.sh
```

## Paso 4: Configurar Variables de Entorno

Si tu aplicación necesita variables de entorno:

```bash
gcloud run services update jump-ai-backend \
  --update-env-vars DATABUTTON_PROJECT_ID=jumpaitechnologies,KEY=value \
  --region us-central1
```

O desde un archivo:
```bash
gcloud run services update jump-ai-backend \
  --env-vars-file .env.yaml \
  --region us-central1
```

Formato del archivo `.env.yaml`:
```yaml
DATABUTTON_PROJECT_ID: jumpaitechnologies
OPENAI_API_KEY: your-key-here
```

## Paso 5: Obtener la URL del Servicio

```bash
gcloud run services describe jump-ai-backend \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)'
```

La URL será algo como:
```
https://jump-ai-backend-xxxxxxxxxx-uc.a.run.app
```

## Paso 6: Actualizar el Frontend

1. Edita `frontend/vite.config.ts` y actualiza la URL del API:

```typescript
__API_URL__: JSON.stringify("https://jump-ai-backend-xxxxxxxxxx-uc.a.run.app"),
__WS_API_URL__: JSON.stringify("wss://jump-ai-backend-xxxxxxxxxx-uc.a.run.app"),
```

2. Reconstruye y re-despliega el frontend:
```bash
cd ../frontend
yarn build
firebase deploy --only hosting
```

## Configuración Adicional

### Dominios Personalizados

1. Ve a Cloud Run Console
2. Selecciona tu servicio
3. Click en "Manage Custom Domains"
4. Sigue las instrucciones

### Límites y Escalado

```bash
gcloud run services update jump-ai-backend \
  --min-instances 0 \
  --max-instances 10 \
  --concurrency 80 \
  --cpu 1 \
  --memory 512Mi \
  --region us-central1
```

### Ver Logs

```bash
gcloud run services logs read jump-ai-backend \
  --region us-central1 \
  --limit 50
```

O en tiempo real:
```bash
gcloud run services logs tail jump-ai-backend \
  --region us-central1
```

### Autenticación (Opcional)

Si quieres proteger tu API:

1. **Desplegar con autenticación requerida**:
```bash
gcloud run deploy jump-ai-backend \
  --source . \
  --no-allow-unauthenticated \
  --region us-central1
```

2. **Crear una cuenta de servicio** para el frontend:
```bash
gcloud iam service-accounts create frontend-invoker
```

3. **Dar permisos**:
```bash
gcloud run services add-iam-policy-binding jump-ai-backend \
  --member="serviceAccount:frontend-invoker@jumpaitechnologies.iam.gserviceaccount.com" \
  --role="roles/run.invoker" \
  --region us-central1
```

## Comandos Útiles

### Ver todos los servicios
```bash
gcloud run services list
```

### Eliminar un servicio
```bash
gcloud run services delete jump-ai-backend --region us-central1
```

### Ver revisiones
```bash
gcloud run revisions list --service jump-ai-backend --region us-central1
```

### Rollback a versión anterior
```bash
gcloud run services update-traffic jump-ai-backend \
  --to-revisions REVISION_NAME=100 \
  --region us-central1
```

## CI/CD con GitHub Actions

Crea `.github/workflows/deploy-backend.yml`:

```yaml
name: Deploy Backend to Cloud Run

on:
  push:
    branches:
      - main
    paths:
      - 'jump-ai-technologies/backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - id: auth
        uses: google-github-actions/auth@v1
        with:
          credentials_json: '${{ secrets.GCP_SA_KEY }}'
      
      - name: Deploy to Cloud Run
        uses: google-github-actions/deploy-cloudrun@v1
        with:
          service: jump-ai-backend
          region: us-central1
          source: ./jump-ai-technologies/backend
          flags: '--allow-unauthenticated --port 8080'
```

## Costos

Cloud Run es muy económico:
- **Gratis**: 2 millones de peticiones/mes
- **Gratis**: 360,000 GB-segundos de memoria/mes
- **Gratis**: 180,000 vCPU-segundos/mes
- Solo pagas por uso (cuando hay peticiones)

## Troubleshooting

### Error: "Permission denied"
```bash
gcloud auth login
gcloud config set project jumpaitechnologies
```

### Error: "API not enabled"
```bash
gcloud services enable run.googleapis.com
```

### Error: "Port not found"
Asegúrate de que el Dockerfile expone el puerto 8080 y uvicorn lo usa.

### Ver logs de error
```bash
gcloud run services logs read jump-ai-backend --region us-central1 --limit 100
```

## Recursos

- [Cloud Run Documentation](https://cloud.google.com/run/docs)
- [Cloud Run Pricing](https://cloud.google.com/run/pricing)
- [FastAPI on Cloud Run](https://cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-python-service)

