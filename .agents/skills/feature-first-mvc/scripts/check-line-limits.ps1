param(
  [int]$MaxLines = 150,
  [string]$TargetDir = "src"
)

$extensions = @("*.ts", "*.tsx", "*.css")
$files = Get-ChildItem -Path $TargetDir -Recurse -File -Include $extensions
$violations = @()

foreach ($file in $files) {
  $lineCount = (Get-Content -Path $file.FullName).Count
  if ($lineCount -gt $MaxLines) {
    $violations += [PSCustomObject]@{
      Lines = $lineCount
      File  = $file.FullName
    }
  }
}

if ($violations.Count -gt 0) {
  Write-Host "ERROR: Found $($violations.Count) file(s) exceeding $MaxLines lines:" -ForegroundColor Red
  $violations | Sort-Object -Property Lines -Descending | Format-Table -AutoSize
  exit 1
}

Write-Host "OK: All $($files.Count) source files in '$TargetDir' are within $MaxLines lines." -ForegroundColor Green
exit 0
