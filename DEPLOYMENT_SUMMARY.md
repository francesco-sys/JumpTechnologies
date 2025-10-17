# 🚀 Resumen de Despliegue - Jump AI Technologies

## ✅ Estado del Despliegue: COMPLETADO

### 📱 Frontend
- **Plataforma**: Firebase Hosting
- **URL Principal**: https://jumpaitechnologies.web.app
- **URL Alternativa**: https://jumpaitechnologies.firebaseapp.com
- **Estado**: ✅ Desplegado y funcionando

### ⚙️ Backend
- **Plataforma**: Google Cloud Run
- **URL**: https://jump-backend-542244545211.us-central1.run.app
- **Región**: us-central1
- **Estado**: ✅ Desplegado y funcionando

## 🔧 Configuración Realizada

### Frontend (Firebase)
1. ✅ Configuración de Firebase Hosting
   - `firebase.json` - Configuración de hosting
   - `.firebaserc` - Proyecto: jumpaitechnologies
2. ✅ Scripts agregados al `package.json`:
   - `yarn deploy` - Build y deploy automático
   - `yarn firebase:init` - Reinicializar Firebase

### Backend (Cloud Run)
1. ✅ Dockerfile para Python 3.11
2. ✅ Configuración de CORS para permitir peticiones desde Firebase
3. ✅ `.dockerignore` para optimizar la imagen
4. ✅ Variables de entorno configuradas:
   - `RESEND_API_KEY` - Para envío de emails
   - `DATABUTTON_PROJECT_ID` - ID del proyecto
   - `DATABUTTON_SERVICE_TYPE` - Tipo de servicio (prodx)
   - `DATABUTTON_EXTENSIONS` - Configuración de Firebase Auth
5. ✅ Despliegue automático con `gcloud`
6. ✅ Email API configurado con Resend

## 🌐 URLs de Acceso

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | https://jumpaitechnologies.web.app | Aplicación web principal |
| **Backend API** | https://jump-backend-542244545211.us-central1.run.app | API REST de FastAPI |
| **Firebase Console** | https://console.firebase.google.com/project/jumpaitechnologies | Panel de control Firebase |
| **Cloud Run Console** | https://console.cloud.google.com/run?project=jumpaitechnologies | Panel de control Cloud Run |

## 📋 Próximos Despliegues

### Frontend
```bash
cd jump-ai-technologies/frontend
yarn build
firebase deploy --only hosting
```

O simplemente:
```bash
cd jump-ai-technologies/frontend
yarn deploy
```

### Backend
```bash
cd jump-ai-technologies/backend
gcloud run deploy jump-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --env-vars-file env.yaml \
  --quiet
```

O usar el script:
```bash
cd jump-ai-technologies/backend
./deploy-cloudrun.sh
```

**Nota**: El archivo `env.yaml` contiene las variables de entorno necesarias para el backend.

## 🔐 Seguridad y CORS

El backend está configurado para aceptar peticiones desde:
- ✅ `https://jumpaitechnologies.web.app`
- ✅ `https://jumpaitechnologies.firebaseapp.com`
- ✅ `http://localhost:5173` (desarrollo local)
- ✅ `http://localhost:3000` (desarrollo local)

## 📊 Configuración de Entorno

### Desarrollo Local
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`

### Producción
- Frontend: `https://jumpaitechnologies.web.app`
- Backend: `https://jump-backend-542244545211.us-central1.run.app`

El frontend detecta automáticamente el entorno y usa las URLs correspondientes.

## 💰 Costos

### Firebase Hosting
- ✅ Gratis hasta 10 GB de almacenamiento
- ✅ Gratis hasta 360 MB/día de transferencia
- ✅ Sin límite de sitios desplegados

### Google Cloud Run
- ✅ Gratis: 2 millones de peticiones/mes
- ✅ Gratis: 360,000 GB-segundos de memoria/mes
- ✅ Gratis: 180,000 vCPU-segundos/mes
- ✅ Solo pagas por uso real (cuando hay peticiones)

## 📚 Documentación de Referencia

- [Frontend - Guía de Despliegue Firebase](./frontend/DEPLOYMENT.md)
- [Backend - Guía de Despliegue Cloud Run](./backend/CLOUD_RUN_DEPLOYMENT.md)
- [Firebase Console](https://console.firebase.google.com/project/jumpaitechnologies)
- [Cloud Run Console](https://console.cloud.google.com/run?project=jumpaitechnologies)

## 🔄 Comandos Útiles

### Ver logs del backend
```bash
gcloud run services logs read jump-backend --region us-central1 --limit 50
```

### Ver estado del frontend
```bash
firebase hosting:sites:list
```

### Rollback del backend
```bash
gcloud run revisions list --service jump-backend --region us-central1
gcloud run services update-traffic jump-backend \
  --to-revisions REVISION_NAME=100 \
  --region us-central1
```

### Rollback del frontend
Desde Firebase Console > Hosting > Seleccionar versión anterior > "Set as active"

## 🚨 Solución de Problemas

### Frontend no se conecta al backend
1. Verifica que el backend esté funcionando:
   ```bash
   curl https://jump-backend-542244545211.us-central1.run.app/routes
   ```
2. Revisa la consola del navegador para errores de CORS
3. Verifica que `vite.config.ts` tenga la URL correcta del backend

### Backend no responde
1. Revisa los logs:
   ```bash
   gcloud run services logs read jump-backend --region us-central1
   ```
2. Verifica que el servicio esté activo:
   ```bash
   gcloud run services describe jump-backend --region us-central1
   ```

### Email no se envía
1. Verifica que las variables de entorno estén configuradas:
   ```bash
   gcloud run services describe jump-backend --region us-central1 --format="value(spec.template.spec.containers[0].env)"
   ```
2. En modo de prueba, Resend solo envía a `jero@ajumptechnologies.ai`
3. Para enviar a cualquier destinatario, verifica un dominio en [resend.com/domains](https://resend.com/domains)

## ✨ Mejoras Futuras

### Sugerencias para CI/CD
- [ ] Configurar GitHub Actions para despliegue automático
- [ ] Agregar tests antes del despliegue
- [ ] Implementar staging environment
- [ ] Configurar monitoreo y alertas

### Sugerencias de Optimización
- [ ] Agregar CDN para assets estáticos
- [ ] Configurar caching agresivo
- [ ] Implementar server-side rendering (SSR)
- [ ] Optimizar imágenes con Cloudinary o similar

### Sugerencias de Seguridad
- [ ] Configurar autenticación en Cloud Run (si es necesario)
- [ ] Implementar rate limiting
- [ ] Agregar API keys para servicios externos
- [ ] Configurar SSL/TLS personalizado

---

**Última actualización**: 7 de Octubre, 2025
**Desplegado por**: francesco@jumptechnologies.ai
**Estado**: ✅ Todo funcionando correctamente

## 📧 Configuración de Email (Resend)

### Estado Actual
- ✅ API Key configurada
- ✅ Endpoint `/routes/send-email` funcionando
- ⚠️ En modo de prueba (solo envía a `jero@jumptechnologies.ai`)

### Para Producción
Para enviar emails a cualquier destinatario:
1. Accede a [resend.com/domains](https://resend.com/domains)
2. Verifica un dominio propio (ej: `jumpaitechnologies.com`)
3. Actualiza el `from` en `backend/app/apis/email_api/__init__.py`:
   ```python
   "from": "JUMP AI <contacto@tudominio.com>",
   ```
4. Re-despliega el backend

### Prueba del Endpoint
```bash
curl -X POST https://jump-backend-542244545211.us-central1.run.app/routes/send-email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Mensaje de prueba"}'
```

