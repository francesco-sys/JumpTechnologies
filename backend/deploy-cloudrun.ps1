# Deploy FastAPI backend to Google Cloud Run
# Make sure you have gcloud CLI installed and authenticated

$PROJECT_ID = "jumpaitechnologies"
$SERVICE_NAME = "jump-backend"
$REGION = "us-central1"

Write-Host "🚀 Deploying backend to Cloud Run..." -ForegroundColor Cyan
Write-Host "Service: $SERVICE_NAME" -ForegroundColor Yellow
Write-Host "Region: $REGION" -ForegroundColor Yellow
Write-Host ""

# Build and deploy with environment variables
gcloud run deploy $SERVICE_NAME `
  --source . `
  --platform managed `
  --region $REGION `
  --allow-unauthenticated `
  --project $PROJECT_ID `
  --port 8080 `
  --env-vars-file env.yaml `
  --quiet

if ($LASTEXITCODE -eq 0) {
  Write-Host ""
  Write-Host "✅ Deployment complete!" -ForegroundColor Green
  Write-Host "🌐 Your API is available at: https://jump-backend-542244545211.us-central1.run.app" -ForegroundColor Green
  Write-Host ""
  Write-Host "📝 To view logs:" -ForegroundColor Cyan
  Write-Host "   gcloud run services logs read $SERVICE_NAME --region $REGION --limit 50" -ForegroundColor Gray
} else {
  Write-Host ""
  Write-Host "❌ Deployment failed!" -ForegroundColor Red
  exit 1
}

