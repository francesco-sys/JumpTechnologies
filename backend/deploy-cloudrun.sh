#!/bin/bash

# Deploy FastAPI backend to Google Cloud Run
# Make sure you have gcloud CLI installed and authenticated

PROJECT_ID="jumpaitechnologies"
SERVICE_NAME="jump-backend"
REGION="us-central1"

echo "🚀 Deploying backend to Cloud Run..."
echo "Service: $SERVICE_NAME"
echo "Region: $REGION"
echo ""

# Fix for Git Bash on Windows - use gcloud.cmd instead of gcloud
# This avoids Python path issues with Windows Store alias
GCLOUD_CMD="gcloud"
if [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "win32" ]]; then
  GCLOUD_CMD="gcloud.cmd"
fi

# Build and deploy with environment variables
$GCLOUD_CMD run deploy $SERVICE_NAME \
  --source . \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --project $PROJECT_ID \
  --port 8080 \
  --env-vars-file env.yaml \
  --quiet

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Deployment complete!"
  echo "🌐 Your API is available at: https://jump-backend-542244545211.us-central1.run.app"
  echo ""
  echo "📝 To view logs:"
  echo "   gcloud run services logs read $SERVICE_NAME --region $REGION --limit 50"
else
  echo ""
  echo "❌ Deployment failed!"
  exit 1
fi

