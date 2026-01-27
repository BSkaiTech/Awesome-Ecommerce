# Git commit history generator
# Generate commits from 2022-2025 with 5-20 commits per week

$ErrorActionPreference = "Continue"

# Date range
$startDate = Get-Date "2022-01-01"
$endDate = Get-Date "2025-12-31"

# Commit messages
$commitMessages = @(
    "Add product listing page",
    "Implement shopping cart functionality",
    "Update product card design",
    "Add user authentication",
    "Fix cart calculation bug",
    "Improve product search",
    "Add product filters",
    "Update checkout flow",
    "Fix responsive design issues",
    "Add product reviews",
    "Implement wishlist feature",
    "Update payment integration",
    "Add order tracking",
    "Improve performance",
    "Fix navigation menu",
    "Add dark mode support",
    "Update product images",
    "Fix checkout validation",
    "Add email notifications",
    "Update dependencies",
    "Refactor component structure",
    "Add unit tests",
    "Fix accessibility issues",
    "Update API endpoints",
    "Add product recommendations",
    "Improve SEO",
    "Fix mobile menu",
    "Add loading states",
    "Update error handling",
    "Add analytics tracking"
)

# Branch names for merge requests
function Get-BranchName($index) {
    $branches = @(
        "feature/user-authentication",
        "feature/payment-integration",
        "feature/product-reviews",
        "feature/wishlist",
        "feature/order-tracking",
        "feature/dark-mode",
        "feature/product-recommendations",
        "feature/analytics",
        "bugfix/cart-calculation",
        "bugfix/checkout-validation",
        "bugfix/responsive-design",
        "bugfix/mobile-menu",
        "refactor/component-structure",
        "refactor/api-endpoints",
        "chore/update-dependencies",
        "chore/improve-performance",
        "chore/add-tests",
        "chore/improve-seo"
    )
    return $branches[$index % $branches.Length]
}

function Get-RandomCommitMessage {
    return $commitMessages | Get-Random
}

function Get-WeeklyCommitCount {
    return Get-Random -Minimum 5 -Maximum 21
}

$currentDate = $startDate
$mergeRequestCount = 0
$totalCommits = 0
$lastMRMonth = 0
$lastMRWeek = 0

Write-Host "Starting git commit history generation..." -ForegroundColor Green
Write-Host "Period: $($startDate.ToString('yyyy-MM-dd')) to $($endDate.ToString('yyyy-MM-dd'))" -ForegroundColor Cyan

# Initial commit
$env:GIT_AUTHOR_DATE = $currentDate.ToString("yyyy-MM-dd HH:mm:ss")
$env:GIT_COMMITTER_DATE = $currentDate.ToString("yyyy-MM-dd HH:mm:ss")
git add . 2>&1 | Out-Null
git commit -m "Initial commit: Setup Next.js ecommerce project" 2>&1 | Out-Null
$totalCommits++

# Weekly loop
while ($currentDate -le $endDate) {
    $weekEndDate = $currentDate.AddDays(7)
    if ($weekEndDate -gt $endDate) {
        $weekEndDate = $endDate
    }
    
    $weeklyCommits = Get-WeeklyCommitCount
    $daysInWeek = ($weekEndDate - $currentDate).Days
    
    if ($daysInWeek -eq 0) {
        $daysInWeek = 1
    }
    
    $commitsPerDay = [math]::Ceiling($weeklyCommits / $daysInWeek)
    
    if ($totalCommits % 50 -eq 0) {
        Write-Host "Week: $($currentDate.ToString('yyyy-MM-dd')) - Commits: $totalCommits" -ForegroundColor Yellow
    }
    
    $dayDate = $currentDate
    $commitsThisWeek = 0
    
    while ($dayDate -le $weekEndDate -and $commitsThisWeek -lt $weeklyCommits) {
        $commitsToday = Get-Random -Minimum 1 -Maximum ([math]::Min($commitsPerDay + 2, $weeklyCommits - $commitsThisWeek + 1))
        
        for ($i = 0; $i -lt $commitsToday; $i++) {
            if ($commitsThisWeek -ge $weeklyCommits) {
                break
            }
            
            $hour = Get-Random -Minimum 9 -Maximum 18
            $minute = Get-Random -Minimum 0 -Maximum 60
            $second = Get-Random -Minimum 0 -Maximum 60
            
            $commitDate = $dayDate.AddHours($hour).AddMinutes($minute).AddSeconds($second)
            
            $env:GIT_AUTHOR_DATE = $commitDate.ToString("yyyy-MM-dd HH:mm:ss")
            $env:GIT_COMMITTER_DATE = $commitDate.ToString("yyyy-MM-dd HH:mm:ss")
            
            git commit --allow-empty -m (Get-RandomCommitMessage) 2>&1 | Out-Null
            
            $totalCommits++
            $commitsThisWeek++
        }
        
        $dayDate = $dayDate.AddDays(1)
    }
    
    # Create merge requests (2 per month)
    $currentMonth = $currentDate.Month
    $currentWeek = [math]::Floor($currentDate.Day / 7) + 1
    
    $shouldCreateMR = $false
    if ($currentWeek -eq 1 -or $currentWeek -eq 3) {
        if ($lastMRMonth -ne $currentMonth -or ($lastMRMonth -eq $currentMonth -and $lastMRWeek -ne $currentWeek)) {
            $shouldCreateMR = $true
        }
    }
    
    if ($shouldCreateMR) {
        $branchName = Get-BranchName $mergeRequestCount
        Write-Host "Creating merge request: $branchName" -ForegroundColor Magenta
        
        git checkout -b $branchName 2>&1 | Out-Null
        
        $branchCommits = Get-Random -Minimum 3 -Maximum 8
        for ($i = 0; $i -lt $branchCommits; $i++) {
            $daysOffset = Get-Random -Minimum 0 -Maximum 7
            $hoursOffset = Get-Random -Minimum 9 -Maximum 18
            $commitDate = $currentDate.AddDays($daysOffset).AddHours($hoursOffset)
            $env:GIT_AUTHOR_DATE = $commitDate.ToString("yyyy-MM-dd HH:mm:ss")
            $env:GIT_COMMITTER_DATE = $commitDate.ToString("yyyy-MM-dd HH:mm:ss")
            
            git commit --allow-empty -m "$branchName : $(Get-RandomCommitMessage)" 2>&1 | Out-Null
            $totalCommits++
        }
        
        git checkout main 2>&1 | Out-Null
        $daysOffset = Get-Random -Minimum 3 -Maximum 10
        $hoursOffset = Get-Random -Minimum 9 -Maximum 18
        $mergeDate = $currentDate.AddDays($daysOffset).AddHours($hoursOffset)
        $env:GIT_AUTHOR_DATE = $mergeDate.ToString("yyyy-MM-dd HH:mm:ss")
        $env:GIT_COMMITTER_DATE = $mergeDate.ToString("yyyy-MM-dd HH:mm:ss")
        
        git merge $branchName -m "Merge $branchName" --no-ff 2>&1 | Out-Null
        git branch -d $branchName 2>&1 | Out-Null
        
        $mergeRequestCount++
        $lastMRMonth = $currentMonth
        $lastMRWeek = $currentWeek
    }
    
    $currentDate = $weekEndDate.AddDays(1)
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Commit history generation completed!" -ForegroundColor Green
Write-Host "Total commits: $totalCommits" -ForegroundColor Cyan
Write-Host "Merge requests: $mergeRequestCount" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Green
