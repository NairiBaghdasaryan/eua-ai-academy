# Export in-person and MBA Word files to PDF for the website (needs Microsoft Word).
# Usage: powershell -File tools\in-person\export_pdfs.ps1 -Source "<folder>" -Lang en
param([Parameter(Mandatory)][string]$Source, [ValidateSet("en","hy")][string]$Lang = "en")
$out = Join-Path $PSScriptRoot "..\..\landing\assets\programs" | Resolve-Path
$files = @{}
Get-ChildItem $Source -Recurse -Filter *.docx | Where-Object {
  if ($_.Name -match '^~\$|track_guide') { return $false }
  $isHy = $_.Name -match '(?i)_HY\.docx$'
  if ($Lang -eq 'en' -and $isHy) { return $false }
  if ($Lang -eq 'hy' -and -not $isHy) { return $false }
  return $true
} | ForEach-Object {
  if ($_.Name -match '(?<!\d)(4|12)_Week') {
    $weeks = $Matches[1]; $group = "explorers"
    foreach ($g in "education","operations","content","business") { if ($_.Name -match $g) { $group = $g } }
    $key = "$group-$weeks"
    if (-not $files[$key] -or $_.LastWriteTime -gt (Get-Item -LiteralPath $files[$key]).LastWriteTime) {
      $files[$key] = $_.FullName
    }
  }
}
$mbaSearch = @((Join-Path $Source "1 year MBA"), (Join-Path $Source "1 year MBA\Հայերեն"))
$mbaCandidates = @()
foreach ($dir in $mbaSearch) {
  if (-not (Test-Path $dir)) { continue }
  Get-ChildItem $dir -Filter *.docx | Where-Object {
    if ($_.Name -match '^~\$' -or $_.Name -notmatch 'MBA.*Artificial') { return $false }
    $isHy = $_.Name -match '(?i)_HY\.docx$'
    if ($Lang -eq 'en' -and $isHy) { return $false }
    if ($Lang -eq 'hy' -and -not $isHy) { return $false }
    return $true
  } | ForEach-Object { $mbaCandidates += $_ }
}
$mbaDoc = $mbaCandidates | Sort-Object { if ($_.Name -match 'revised') { 1 } else { 0 } }, LastWriteTime -Descending | Select-Object -First 1

$tmp = Join-Path ([IO.Path]::GetTempPath()) ("eua-pdf-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory $tmp | Out-Null
$word = New-Object -ComObject Word.Application
$word.Visible = $false; $word.DisplayAlerts = 0
function Export-One($docPath, $pdfName) {
  $base = [IO.Path]::GetFileNameWithoutExtension($docPath)
  Copy-Item -LiteralPath $docPath "$tmp\$base.docx"
  $doc = $word.Documents.Open("$tmp\$base.docx", $false, $true, $false)
  $doc.Repaginate()
  $pages = $doc.ComputeStatistics(2)
  $doc.SaveAs2("$tmp\$pdfName", 17)
  $doc.Close([ref]$false)
  Copy-Item "$tmp\$pdfName" (Join-Path $out $pdfName) -Force
  return $pages
}
try {
  foreach ($key in $files.Keys | Sort-Object) {
    $pages = Export-One $files[$key] "EUA-AI-$key-weeks-$Lang.pdf"
    "$key  $pages pages  <- $([IO.Path]::GetFileName($files[$key]))"
  }
  if ($mbaDoc) {
    $mbaName = "EUA-MBA-artificial-intelligence-one-year-$Lang.pdf"
    $pages = Export-One $mbaDoc.FullName $mbaName
    "mba  $pages pages  <- $($mbaDoc.Name)"
  }
} finally { $word.Quit([ref]$false) }