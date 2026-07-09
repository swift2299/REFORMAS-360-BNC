#Requires -Version 5.1
<#
.SYNOPSIS
  Fix-up: limpia las barras de escape introducidas accidentalmente en
  el primer run del script principal. Convierte "Reforma\ 360\ BCN" -> "Reforma 360 BCN"
.DESCRIPTION
  Solo corrige el patron roto del primer script. No toca nada mas.
#>
param(
    [string]$Root
)

$ErrorActionPreference = "Stop"
if (-not $Root) { $Root = (Get-Location).Path }

$validExt = @(".html",".htm",".json",".js",".css",".md",".svg",".txt",".ps1",".xml",".yml",".yaml")

# Solo excluir backups, reports, screenshots y archivos del propio sprint
$excludePathPatterns = @(
    "\.git\",
    "\BACKUP-pre-brand-001\",
    "\RED-screenshots\",
    "\VERIFY-screenshots\",
    "\RED_REPORT-",
    "\GREEN_REPORT-",
    "\VERIFICATION_REPORT-",
    "\BACKUP-",
    "\DRY-RUN.log",
    "\GREEN-RUN",
    "\fix-escaped-spaces.ps1"
)

# El bug fue en el To: "Reforma 360 BCN" (con espacios) que [regex]::Escape
# convertia en "Reforma\ 360\ BCN" (con barras) en el texto de reemplazo.
# Esto aparece en archivos HTML/JSON/SVG/MD/JS como texto literal o como
# contenido de strings. Tambien "reforma\ 360\ bcn" (lowercase) en paths.

$fixes = @(
    @{ From = 'Reforma\ 360\ BCN'; To = 'Reforma 360 BCN' },
    @{ From = 'REFORMA\ 360\ BCN'; To = 'REFORMA 360 BCN' }
)

Write-Host ""
Write-Host "=== Fix-up: limpieza de barras de escape ==="
Write-Host "Root: $Root"
Write-Host ""

$files = Get-ChildItem -Path $Root -Recurse -File |
    Where-Object { $validExt -contains $_.Extension.ToLower() } |
    Where-Object {
        $rel = $_.FullName
        -not ($excludePathPatterns | Where-Object { $rel -like "*$_*" })
    }

Write-Host "Archivos a escanear: $($files.Count)"
Write-Host ""

$modified = 0
$totalRepl = 0
$perFile = @()

foreach ($file in $files) {
    try {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $original = $content
        $fileRepl = 0

        foreach ($f in $fixes) {
            $count = ([regex]::Matches($content, [regex]::Escape($f.From))).Count
            if ($count -gt 0) {
                $content = $content.Replace($f.From, $f.To)
                $fileRepl += $count
            }
        }

        if ($content -ne $original) {
            [System.IO.File]::WriteAllText($file.FullName, $content, (New-Object System.Text.UTF8Encoding $false))
            $modified++
            $totalRepl += $fileRepl
            $perFile += [PSCustomObject]@{
                File     = $file.FullName.Substring($Root.Length + 1)
                Replaces = $fileRepl
            }
            Write-Host ("  [FIX] {0}  ({1} cambios)" -f $file.Name, $fileRepl)
        }
    } catch {
        Write-Host ("  [FAIL] {0}: {1}" -f $file.FullName, $_.Exception.Message)
    }
}

Write-Host ""
Write-Host "=== RESUMEN ==="
Write-Host ("  Modificados  : {0}" -f $modified)
Write-Host ("  Total cambios: {0}" -f $totalRepl)
