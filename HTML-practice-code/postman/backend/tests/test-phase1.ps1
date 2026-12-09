$BASE = "http://localhost:3000"
$passed = 0
$failed = 0
$total = 0

function Check-Test {
    param($Name, $Expected, $Actual)
    $script:total++
    if ($Expected -eq $Actual) {
        Write-Host "PASS $Name ($Actual)" -ForegroundColor Green
        $script:passed++
    } else {
        Write-Host "FAIL $Name expected $Expected got $Actual" -ForegroundColor Red
        $script:failed++
    }
}

# Server চালু আছে কিনা চেক করা
try {
    $ping = Invoke-WebRequest -Uri "$BASE/" -UseBasicParsing -ErrorAction Stop
} catch {
    Write-Host "আগে npm run dev চালাও" -ForegroundColor Red
    exit 1
}

$rand = Get-Random -Minimum 1000 -Maximum 99999
$userBody = @{
    name = "Jamiul Islam"
    username = "jamiul_$rand"
    email = "jamiul$rand@example.com"
    bio = "CSE Student & Developer"
} | ConvertTo-Json

# 1. Create User (201)
$createdUserId = ""
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users" -Method POST -Body $userBody -ContentType "application/json" -UseBasicParsing
    $json = $res.Content | ConvertFrom-Json
    $createdUserId = $json.data._id
    Check-Test "POST /api/users" 201 ([int]$res.StatusCode)
} catch {
    $code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
    Check-Test "POST /api/users" 201 $code
}

# 2. Validation Error - Missing Required Field (400)
$badBody = @{ bio = "No name or email" } | ConvertTo-Json
$status = 0
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users" -Method POST -Body $badBody -ContentType "application/json" -UseBasicParsing
    $status = [int]$res.StatusCode
} catch {
    $status = [int]$_.Exception.Response.StatusCode.value__
}
Check-Test "POST /api/users (Missing Fields -> 400)" 400 $status

# 3. Duplicate Error - Same Email/Username (409)
$status = 0
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users" -Method POST -Body $userBody -ContentType "application/json" -UseBasicParsing
    $status = [int]$res.StatusCode
} catch {
    $status = [int]$_.Exception.Response.StatusCode.value__
}
Check-Test "POST /api/users (Duplicate -> 409)" 409 $status

# 4. Get All Users (200)
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users" -Method GET -UseBasicParsing
    Check-Test "GET /api/users" 200 ([int]$res.StatusCode)
} catch {
    Check-Test "GET /api/users" 200 ([int]$_.Exception.Response.StatusCode.value__)
}

# 5. Get Single User (200)
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users/$createdUserId" -Method GET -UseBasicParsing
    Check-Test "GET /api/users/:id" 200 ([int]$res.StatusCode)
} catch {
    Check-Test "GET /api/users/:id" 200 ([int]$_.Exception.Response.StatusCode.value__)
}

# 6. Invalid ObjectId (400)
$status = 0
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users/12345invalidid" -Method GET -UseBasicParsing
    $status = [int]$res.StatusCode
} catch {
    $status = [int]$_.Exception.Response.StatusCode.value__
}
Check-Test "GET /api/users/:id (Invalid ID -> 400)" 400 $status

# 7. Update User (200)
$updateBody = @{ bio = "Updated Bio for Phase 1" } | ConvertTo-Json
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users/$createdUserId" -Method PUT -Body $updateBody -ContentType "application/json" -UseBasicParsing
    Check-Test "PUT /api/users/:id" 200 ([int]$res.StatusCode)
} catch {
    Check-Test "PUT /api/users/:id" 200 ([int]$_.Exception.Response.StatusCode.value__)
}

# 8. Delete User (200)
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users/$createdUserId" -Method DELETE -UseBasicParsing
    Check-Test "DELETE /api/users/:id" 200 ([int]$res.StatusCode)
} catch {
    Check-Test "DELETE /api/users/:id" 200 ([int]$_.Exception.Response.StatusCode.value__)
}

# 9. Get Deleted User -> Not Found (404)
$status = 0
try {
    $res = Invoke-WebRequest -Uri "$BASE/api/users/$createdUserId" -Method GET -UseBasicParsing
    $status = [int]$res.StatusCode
} catch {
    $status = [int]$_.Exception.Response.StatusCode.value__
}
Check-Test "GET /api/users/:id (Deleted -> 404)" 404 $status

Write-Host "`nTotal: $total Passed: $passed Failed: $failed" -ForegroundColor Cyan
if ($failed -gt 0) { exit 1 }