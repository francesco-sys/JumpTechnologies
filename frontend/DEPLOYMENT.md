# Guía de Despliegue a Firebase

Este documento describe cómo desplegar el frontend de Jump AI Technologies a Firebase Hosting.

## Requisitos Previos

1. **Node.js y npm** instalados
2. **Firebase CLI** instalado globalmente
3. **Cuenta de Firebase** y proyecto creado

## Instalación de Firebase CLI

Si no tienes Firebase CLI instalado, ejecuta:

```bash
npm install -g firebase-tools
```

## Configuración Inicial

### 1. Login en Firebase

Primero, inicia sesión en Firebase:

```bash
firebase login
```

Esto abrirá tu navegador para autenticarte con tu cuenta de Google.

### 2. Crear o Configurar el Proyecto Firebase

Tienes dos opciones:

#### Opción A: Usar un proyecto existente

Si ya tienes un proyecto en Firebase Console:

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Crea un nuevo proyecto o selecciona uno existente
3. Copia el ID del proyecto
4. Edita el archivo `.firebaserc` y reemplaza `"jump-ai-technologies"` con tu ID de proyecto

#### Opción B: Crear un nuevo proyecto desde la CLI

```bash
firebase projects:create
```

### 3. Habilitar Firebase Hosting

En Firebase Console:
1. Ve a tu proyecto
2. En el menú lateral, selecciona "Hosting"
3. Haz clic en "Get started" y sigue las instrucciones

## Despliegue

### Despliegue Completo (Build + Deploy)

Para construir y desplegar en un solo comando:

```bash
cd jump-ai-technologies/frontend
npm run deploy
```

O usando yarn:

```bash
cd jump-ai-technologies/frontend
yarn deploy
```

### Despliegue Manual (Paso a Paso)

#### 1. Construir el proyecto

```bash
npm run build
```

Esto generará los archivos optimizados en la carpeta `dist/`.

#### 2. Desplegar a Firebase

```bash
firebase deploy --only hosting
```

### Vista Previa Local

Para ver cómo se verá el sitio en producción localmente:

```bash
firebase serve --only hosting
```

## Configuración de Firebase

### firebase.json

Este archivo configura Firebase Hosting:

- **public**: `dist` - Carpeta que contiene los archivos a desplegar
- **rewrites**: Redirige todas las rutas a `index.html` (necesario para SPA)
- **headers**: Configura el caché para archivos estáticos

### .firebaserc

Este archivo especifica qué proyecto de Firebase usar.

## Variables de Entorno

Si tu aplicación usa variables de entorno:

1. Crea un archivo `.env.production` en la carpeta `frontend/`
2. Agrega tus variables de producción
3. Asegúrate de que no esté en `.gitignore` si es necesario compartirlo (o usa Firebase Config)

Ejemplo `.env.production`:
```
VITE_API_URL=https://tu-api-de-produccion.com
VITE_FIREBASE_API_KEY=tu-api-key
```

## Dominios Personalizados

Para agregar un dominio personalizado:

1. Ve a Firebase Console > Hosting
2. Haz clic en "Add custom domain"
3. Sigue las instrucciones para verificar tu dominio
4. Actualiza los registros DNS según las instrucciones

## Scripts Disponibles

- `npm run dev` - Desarrollo local
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa del build local
- `npm run deploy` - Build + Deploy a Firebase
- `npm run firebase:init` - Reinicializar configuración de Firebase

## Solución de Problemas

### Error: "No project active"

```bash
firebase use --add
```

Selecciona tu proyecto de la lista.

### Error: "Permission denied"

Asegúrate de haber iniciado sesión:

```bash
firebase login --reauth
```

### Error en el Build

Verifica que todas las dependencias estén instaladas:

```bash
npm install
# o
yarn install
```

### Ver logs de despliegue

```bash
firebase hosting:channel:list
```

## Canales de Vista Previa (Preview Channels)

Firebase permite crear URLs de vista previa temporales:

```bash
firebase hosting:channel:deploy preview-nombre
```

Esto es útil para probar cambios antes de desplegarlos a producción.

## Rollback

Para volver a una versión anterior:

1. Ve a Firebase Console > Hosting
2. Selecciona la versión anterior
3. Haz clic en los tres puntos y selecciona "Set as active"

## CI/CD (GitHub Actions)

Para automatizar el despliegue con GitHub Actions, crea `.github/workflows/firebase-deploy.yml`:

```yaml
name: Deploy to Firebase Hosting

on:
  push:
    branches:
      - main

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install Dependencies
        working-directory: ./jump-ai-technologies/frontend
        run: npm install
      
      - name: Build
        working-directory: ./jump-ai-technologies/frontend
        run: npm run build
      
      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          channelId: live
          projectId: jump-ai-technologies
          entryPoint: ./jump-ai-technologies/frontend
```

## Recursos Adicionales

- [Documentación de Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
- [Vite Build Options](https://vitejs.dev/config/build-options.html)

