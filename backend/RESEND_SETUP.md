# 📧 Configuración de Resend para Email API

## ✅ Estado Actual

El backend está completamente configurado con Resend para envío de emails.

### Configuración Realizada

1. **API Key**: `RESEND_API_KEY` configurada en variables de entorno de Cloud Run
2. **Endpoint**: `/routes/send-email` - Sin autenticación requerida
3. **Email de destino**: `jero@jumptechnologies.ai`
4. **Email remitente**: `JUMP AI <onboarding@resend.dev>`

### Archivos Modificados

- `backend/app/apis/email_api/__init__.py` - Código de envío de emails
- `backend/routers.json` - Configuración de autenticación (deshabilitada para email_api)
- `backend/env.yaml` - Variables de entorno con RESEND_API_KEY

## 🚀 Uso del Endpoint

### Request

```http
POST /routes/send-email
Content-Type: application/json

{
  "name": "Nombre del remitente",
  "email": "email@example.com",
  "message": "Mensaje del formulario de contacto"
}
```

### Response

```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

### Ejemplo con cURL

```bash
curl -X POST https://jump-backend-542244545211.us-central1.run.app/routes/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "message": "Hola, estoy interesado en sus servicios"
  }'
```

### Ejemplo con PowerShell

```powershell
Invoke-RestMethod -Method Post `
  -Uri "https://jump-backend-542244545211.us-central1.run.app/routes/send-email" `
  -ContentType "application/json" `
  -Body '{"name":"Juan Pérez","email":"juan@example.com","message":"Mensaje de prueba"}'
```

### Ejemplo con JavaScript/Fetch

```javascript
const response = await fetch('https://jump-backend-542244545211.us-central1.run.app/routes/send-email', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Juan Pérez',
    email: 'juan@example.com',
    message: 'Hola, estoy interesado en sus servicios'
  })
});

const result = await response.json();
console.log(result); // { success: true, message: "Email sent successfully" }
```

## ⚠️ Limitaciones Actuales

### Modo de Prueba

Resend está en **modo de prueba**, lo que significa:

- ✅ Funciona perfectamente
- ⚠️ **Solo puede enviar emails a**: `jero@jumptechnologies.ai`
- ❌ No puede enviar a otras direcciones hasta verificar un dominio

Si intentas enviar a otra dirección, verás este error en los logs:
```
You can only send testing emails to your own email address (jero@jumptechnologies.ai). 
To send emails to other recipients, please verify a domain at resend.com/domains
```

## 🔧 Configuración para Producción

Para enviar emails a **cualquier destinatario**, necesitas:

### 1. Verificar un Dominio

1. Ve a [resend.com/domains](https://resend.com/domains)
2. Agrega tu dominio (ej: `jumpaitechnologies.com`)
3. Configura los registros DNS:
   - **SPF Record**
   - **DKIM Record**
   - **DMARC Record** (opcional pero recomendado)
4. Espera a que se verifique (puede tomar unos minutos)

### 2. Actualizar el Email Remitente

Edita `backend/app/apis/email_api/__init__.py`:

```python
# Antes (modo prueba)
"from": "JUMP AI <onboarding@resend.dev>",

# Después (producción con dominio verificado)
"from": "JUMP AI <contacto@jumpaitechnologies.com>",
# o
"from": "JUMP AI <noreply@jumpaitechnologies.com>",
```

### 3. Re-desplegar el Backend

```bash
cd backend
gcloud run deploy jump-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --env-vars-file env.yaml \
  --quiet
```

## 📊 Monitoreo

### Ver Logs en Tiempo Real

```bash
gcloud run services logs tail jump-backend --region us-central1
```

### Ver Últimos 50 Logs

```bash
gcloud run services logs read jump-backend --region us-central1 --limit 50
```

### Filtrar Solo Errores de Email

```bash
gcloud run services logs read jump-backend --region us-central1 --limit 100 | grep "Error sending email"
```

## 🔐 Seguridad

### Variables de Entorno

La API key está almacenada de forma segura en:
- Cloud Run (como variable de entorno)
- `backend/env.yaml` (archivo local - **NO commitear a git**)

### Archivo .gitignore

Asegúrate de que `env.yaml` esté en `.gitignore`:

```gitignore
# Environment files
env.yaml
.env
.env.local
```

### Rotación de API Key

Si necesitas cambiar la API key:

1. Genera una nueva en [resend.com/api-keys](https://resend.com/api-keys)
2. Actualiza `backend/env.yaml`:
   ```yaml
   RESEND_API_KEY: tu_nueva_api_key_aqui
   ```
3. Re-despliega:
   ```bash
   gcloud run services update jump-backend \
     --env-vars-file env.yaml \
     --region us-central1
   ```

## 📈 Límites de Resend

### Plan Gratuito

- ✅ **100 emails/día**
- ✅ **3,000 emails/mes**
- ✅ 1 dominio verificado
- ✅ API completa

### Planes de Pago

Si necesitas más:
- **Pro**: $20/mes - 50,000 emails/mes
- **Enterprise**: Contactar ventas - Sin límites

Ver precios: [resend.com/pricing](https://resend.com/pricing)

## 🧪 Testing

### Test Local

1. Ejecuta el backend localmente:
   ```bash
   cd backend
   uvicorn main:app --reload
   ```

2. Prueba el endpoint:
   ```bash
   curl -X POST http://localhost:8000/routes/send-email \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@example.com","message":"Prueba local"}'
   ```

### Test en Producción

```bash
curl -X POST https://jump-backend-542244545211.us-central1.run.app/routes/send-email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Producción","email":"test@example.com","message":"Prueba en producción"}'
```

## 🐛 Troubleshooting

### Error: "Failed to send email"

1. **Verifica logs**:
   ```bash
   gcloud run services logs read jump-backend --region us-central1 --limit 20
   ```

2. **Verifica variables de entorno**:
   ```bash
   gcloud run services describe jump-backend --region us-central1 \
     --format="value(spec.template.spec.containers[0].env)"
   ```

3. **Verifica que RESEND_API_KEY esté configurada**:
   Debe aparecer en la lista de variables de entorno

### Error: "You can only send testing emails to..."

Esto es normal en modo de prueba. Solución:
1. Verifica un dominio en Resend
2. Cambia el email `from` al dominio verificado
3. Re-despliega

### Email no llega al destinatario

1. Verifica la bandeja de spam
2. Verifica que el email de destino sea `jero@jumptechnologies.ai` (en modo prueba)
3. Revisa los logs del backend para errores

## 📚 Recursos

- [Documentación de Resend](https://resend.com/docs)
- [API Reference de Resend](https://resend.com/docs/api-reference/introduction)
- [Guía de Verificación de Dominio](https://resend.com/docs/dashboard/domains/introduction)
- [Resend Python SDK](https://github.com/resendlabs/resend-python)

---

**Última actualización**: 7 de Octubre, 2025
**Estado**: ✅ Configurado y funcionando en modo de prueba

