# Export the in-person course Word files to PDF for the website (needs Microsoft Word).
# Usage: powershell -File tools\in-person\export_pdfs.ps1 -Source "<folder>" -Lang en
# Run this before import_programs.py so the download list is up to date.
param([Parameter(Mandatory)][string]$Source, [ValidateSet("en","hy")][string]$Lang = "en")
$out = Join-Path $PSScriptRoot "..\..\landing\assets\programs" | Resolve-Path
$files = @{}
Get-ChildItem $Source -Recurse -Filter *.docx | Where-Object {
  $_.Name -notmatch '^~\$|track_guide'
  if ($Lang -eq 'en') { $_.Name -notmatch '_HY\.docx$' } else { $_.Name -match '_HY\.docx$' }
} | Sort-Object LastWriteTime | ForEach-Object {
  if ($_.Name -match '(?<!\d)(4|12)_Week') {
    $weeks = $Matches[1]; $group = "explorers"
    foreach ($g in "education","operations","content","business") { if ($_.Name -match $g) { $group = $g } }
    $files["$group-$weeks"] = $_.FullName
  }
}
# Work on copies in a temporary folder: Word can hang when it exports straight to the site folder.
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("eua-pdf-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory $tmp | Out-Null
$word = New-Object -ComObject Word.Application
$word.Visible = $false; $word.DisplayAlerts = 0
try {
  foreach ($key in $files.Keys | Sort-Object) {
    Copy-Item $files[$key] "$tmp\$key.docx"
    $doc = $word.Documents.Open("$tmp\$key.docx", $false, $true, $false)
    $doc.Repaginate()
    $pages = $doc.ComputeStatistics(2)
    $doc.SaveAs2("$tmp\$key.pdf", 17)
    $doc.Close([ref]$false)
    Copy-Item "$tmp\$key.pdf" (Join-Path $out "EUA-AI-$key-weeks-$Lang.pdf") -Force
    "$key  $pages pages"
  }
} finally { $word.Quit([ref]$false) }
