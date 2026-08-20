$ErrorActionPreference = "Stop"

Write-Host "Resetting Oxford Writes dependencies..." -ForegroundColor Cyan

if (Test-Path "node_modules") {
    Write-Host "Removing node_modules..."
    Remove-Item "node_modules" -Recurse -Force
}

if (Test-Path "package-lock.json") {
    Write-Host "Removing the old package-lock.json..."
    Remove-Item "package-lock.json" -Force
}

Write-Host "Using the public npm registry..."
npm config set registry https://registry.npmjs.org/ --location=project

Write-Host "Installing dependencies and creating a clean package-lock.json..."
npm install

Write-Host "Checking the new lockfile for the inaccessible internal registry..."
$badRegistry = Select-String -Path "package-lock.json" -Pattern "applied-caas-gateway|internal.api.openai.org" -Quiet
if ($badRegistry) {
    throw "The regenerated package-lock.json still contains an internal registry URL. Do not commit it."
}

Write-Host "Running the production build..."
npm run build

Write-Host ""
Write-Host "Dependency reset complete." -ForegroundColor Green
Write-Host "Commit package.json, package-lock.json, .npmrc, .nvmrc, vercel.json, and README.md, then push to GitHub."
