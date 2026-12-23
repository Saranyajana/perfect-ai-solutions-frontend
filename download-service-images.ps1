# Run this PowerShell script from your PERFECT AI SOLUTIONS project folder.
# It downloads the 30 image files into the existing .\images folder.

$ErrorActionPreference = "Stop"
$imagesFolder = Join-Path (Get-Location) "images"

if (-not (Test-Path $imagesFolder)) {
    New-Item -ItemType Directory -Path $imagesFolder | Out-Null
}

$images = [ordered]@{
    "digital-seo.jpg" = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700"
    "digital-google-ads.jpg" = "https://images.unsplash.com/photo-1557838923-2985c318be48?w=700"
    "digital-meta-ads.jpg" = "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=700"
    "digital-social-media.jpg" = "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=700"
    "digital-content-marketing.jpg" = "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=700"
    "digital-video-editing.jpg" = "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=700"
    "digital-reels-shorts.jpg" = "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=700"
    "digital-brand-promotion.jpg" = "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700"

    "web-business-website.jpg" = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700"
    "web-ecommerce-website.jpg" = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700"
    "web-portfolio-website.jpg" = "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700"
    "web-landing-page.jpg" = "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=700"
    "web-applications.jpg" = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700"

    "ai-whatsapp-automation.jpg" = "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=700"
    "ai-chatbots.jpg" = "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700"
    "ai-integration.jpg" = "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700"
    "ai-workflow-automation.jpg" = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
    "ai-business-process.jpg" = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700"
    "ai-lead-capture.jpg" = "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700"
    "ai-reports-analytics.jpg" = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700"
    "ai-appointment-booking.jpg" = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
    "ai-crm-email-automation.jpg" = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700"

    "software-custom-development.jpg" = "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700"
    "software-erp.jpg" = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700"
    "software-crm.jpg" = "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700"
    "software-inventory.jpg" = "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700"
    "software-billing-invoice.jpg" = "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700"
    "software-hr-management.jpg" = "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700"
    "software-backend-database.jpg" = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700"
    "software-school-college.jpg" = "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700"
}

$success = 0
$failed = 0

foreach ($entry in $images.GetEnumerator()) {
    $destination = Join-Path $imagesFolder $entry.Key
    try {
        Invoke-WebRequest -Uri $entry.Value -OutFile $destination -UseBasicParsing
        $size = (Get-Item $destination).Length
        if ($size -lt 1000) { throw "Downloaded file looks too small." }
        Write-Host "Downloaded: $($entry.Key)" -ForegroundColor Green
        $success++
    }
    catch {
        Write-Host "Failed: $($entry.Key) - $($_.Exception.Message)" -ForegroundColor Red
        if (Test-Path $destination) { Remove-Item $destination -Force }
        $failed++
    }
}

Write-Host ""
Write-Host "Completed. Success: $success | Failed: $failed"
Write-Host "Image folder: $imagesFolder"
Read-Host "Press Enter to close"
