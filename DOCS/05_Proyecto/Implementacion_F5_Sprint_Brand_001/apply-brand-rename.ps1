#Requires -Version 5.1
<#
.SYNOPSIS
  Aplica el rebranding "Reformas 360 BNC" -> "Reforma 360 BCN" en archivos de texto del repo.
.DESCRIPTION
  SPRINT-F5-BRAND-001. Script atomico con transaccion logica.
  - Hace los reemplazos en orden seguro (de mas especifico a mas general)
  - Solo procesa extensiones de texto (no binarios)
  - Excluye SVGs del logo, backups, .git, node_modules
  - Excluye el SPEC y PLAN de este sprint (auto-referencias al nombre antiguo)
.PARAMETER DryRun
  Si se indica, NO modifica archivos; solo muestra lo que haria.
.PARAMETER Root
  Raiz del repo. Por defecto la ubicacion actual.
#>
param(
    [switch]$DryRun,
    [string]$Root
)

$ErrorActionPreference = "Stop"

if (-not $Root) { $Root = (Get-Location).Path }

# Extensiones validas (solo texto)
$validExt = @(".html",".htm",".json",".js",".css",".md",".svg",".txt",".ps1",".xml",".yml",".yaml",".tsv",".csv",".map")

# Exclusiones por patron de path
$excludePathPatterns = @(
    "\.git\",
    "\BACKUP-pre-brand-001\",
    "\node_modules\",
    "\RED-screenshots\",
    "\VERIFY-screenshots\",
    "\verify-screenshots\",
    "\RED_REPORT-baseline.csv",
    "\GREEN_REPORT-replacements.csv",
    "\RED_REPORT-",
    "\GREEN_REPORT-",
    "\VERIFICATION_REPORT-",
    "\BACKUP-"
)

# Excluir SVGs del logo (no se tocan - R5)
$excludeFiles = @(
    "logo-symbol.svg",
    "logo-symbol--inverted.svg",
    "logo-symbol--negative.svg",
    "logo-symbol--orange.svg",
    "logo-symbol--white.svg"
)

# Excluir el SPEC, PLAN y SCRIPT de este sprint (auto-referencias)
$excludeExactFiles = @(
    "SPEC-F5-SPRINT-BRAND-001.md",
    "implementation-plan-F5-SPRINT-BRAND-001.md",
    "apply-brand-rename.ps1"
)

# Tabla de reemplazos (orden importa: de mas especifico a mas general)
$replacements = @(
    @{ From = "Reformas 360 BNC"; To = "Reforma 360 BCN" },
    @{ From = "REFORMAS 360 BNC"; To = "REFORMA 360 BCN" },
    @{ From = "reformas360bnc";    To = "reforma360bcn"    },
    @{ From = "REFORMAS360BNC";    To = "REFORMA360BCN"    }
)

Write-Host ""
Write-Host "=== SPRINT-F5-BRAND-001 ==="
Write-Host "Root       : $Root"
Write-Host "DryRun     : $DryRun"
Write-Host "Excluidos  : SVGs logo, .git, backups, SPEC/PLAN de este sprint"
Write-Host ""

$files = Get-ChildItem -Path $Root -Recurse -File |
    Where-Object { $validExt -contains $_.Extension.ToLower() } |
    Where-Object {
        $rel = $_.FullName
        -not ($excludePathPatterns | Where-Object { $rel -like "*$_*" })
    } |
    Where-Object { $excludeFiles -notcontains $_.Name } |
    Where-Object { $excludeExactFiles -notcontains $_.Name }

Write-Host "Archivos a escanear: $($files.Count)"
Write-Host ""

$total = $files.Count
$modified = 0
$skipped = 0
$failed = 0
$totalRepl = 0
$perFile = @()

foreach ($file in $files) {
    try {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $original = $content
        $fileRepl = 0

        foreach ($r in $replacements) {
            $matches = [regex]::Matches($content, [regex]::Escape($r.From), [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)
            if ($matches.Count -gt 0) {
                # IMPORTANTE: NO escapar $r.To, porque el texto de reemplazo se inserta literalmente
                # (escaparlo convierte espacios en "\ " que aparecen como barras en el resultado)
                $content = [regex]::Replace($content, [regex]::Escape($r.From), $r.To, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)
                $fileRepl += $matches.Count
            }
        }

        if ($content -ne $original) {
            if (-not $DryRun) {
                [System.IO.File]::WriteAllText($file.FullName, $content, (New-Object System.Text.UTF8Encoding $false))
            }
            $modified++
            $totalRepl += $fileRepl
            $perFile += [PSCustomObject]@{
                File     = $file.FullName.Substring($Root.Length + 1)
                Replaces = $fileRepl
            }
            if ($DryRun) {
                Write-Host ("  [DRY] {0}  ({1} cambios)" -f $file.Name, $fileRepl)
            } else {
                Write-Host ("  [OK]  {0}  ({1} cambios)" -f $file.Name, $fileRepl)
            }
        } else {
            $skipped++
        }
    }
    catch {
        $failed++
        Write-Host ("  [FAIL] {0}" -f $file.FullName)
        Write-Host ("         Error: {0}" -f $_.Exception.Message)
    }
}

Write-Host ""
Write-Host "=== RESUMEN ==="
Write-Host ("  Escaneados     : {0}" -f $total)
Write-Host ("  Modificados    : {0}" -f $modified)
Write-Host ("  Sin cambios    : {0}" -f $skipped)
Write-Host ("  Con error      : {0}" -f $failed)
Write-Host ("  Total cambios  : {0}" -f $totalRepl)
Write-Host ""

if (-not $DryRun) {
    $perFile | Sort-Object Replaces -Descending |
        Export-Csv -Path "$Root\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\GREEN_REPORT-replacements.csv" -NoTypeInformation -Encoding UTF8
    Write-Host "Reporte por archivo: GREEN_REPORT-replacements.csv"
} else {
    Write-Host "*** DRY RUN - no se modifico ningun archivo ***"
}
