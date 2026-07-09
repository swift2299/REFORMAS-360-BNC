# implementation-plan-F5-SPRINT-BRAND-001 — Rebranding textual

| Campo | Valor |
|-------|-------|
| **ID Plan** | PLAN-F5-SPRINT-BRAND-001 |
| **SPEC** | [SPEC-F5-SPRINT-BRAND-001.md](SPEC-F5-SPRINT-BRAND-001.md) |
| **Sprint** | F5 Sprint Brand 001 |
| **Tipo** | Find & replace masivo, atómico, transaccional |
| **Estado** | BORRADOR — pendiente de aprobación |

---

## 1. Reglas duras (R1..R14 del AGENTS.md)

| # | Regla | Aplicación en este sprint |
|---|-------|---------------------------|
| R1 | No hex hardcoded fuera de `tokens.css` | **NO TOCAR** CSS. Solo se cambian strings. Verificar post-cambio. |
| R2 | No Tailwind | N/A (no se toca CSS) |
| R3 | No deps npm nuevas | N/A (no se toca JS) |
| R4 | No inventar datos | El nuevo nombre viene de aprobación del cliente (registrada en SPEC §11) |
| R5 | Logo transparente, sin texto dentro | **NO TOCAR** SVGs del logo |
| R6 | No saltarse fases | DISCOVER ✅ → SPEC ✅ → PLAN (aquí) → RED → GREEN → REFACTOR → VERIFY → DONE |
| R7 | No emojis en código | N/A |
| R8 | `prefers-reduced-motion` | N/A (no se toca JS de motion) |
| R9 | Solo 3 breakpoints | N/A (no se toca CSS) |
| R10 | Mobile-first | N/A |
| R11 | No nuevos tokens | N/A (no se toca tokens) |
| R12 | No borrar `<!-- PENDIENTE -->` sin dato real | **NO TOCAR** comentarios pendientes |
| R13 | **NO commit automático** | El agente entrega el comando, NO ejecuta `git commit` |
| R14 | **NO `git stash`** | N/A (no se usa stash) |

---

## 2. Skills invocadas por fase

| Fase | Skill | Uso |
|------|-------|-----|
| PHASE 0 | (implícita) | Lectura de AGENTS.md, ls, grep |
| PHASE 1 | `sdd-framework-v1-2` (DISCOVER) | Cubierto en este SPEC §1 |
| PHASE 2 | `sdd-framework-v1-2` (SPEC) | `SPEC-F5-SPRINT-BRAND-001.md` |
| PHASE 3 | `sdd-framework-v1-2` (PLAN) | Este documento |
| PHASE 4 | TDD adaptado (RED = baseline) | Greps baseline + capturas |
| PHASE 5 | (GREEN) | Script PowerShell atómico |
| PHASE 6 | (REFACTOR) | N/A — no hay código que refactorizar (es find/replace textual) |
| PHASE 7 | (VERIFY) | Greps, JSON validation, capturas |
| PHASE 8 | (DONE) | Entrega de comando commit |

---

## 3. Phase 0 — Setup & inventario (ya hecho)

### 3.1 Baseline (PHASE 4 = RED)

Antes de tocar nada, dejar evidencia del estado actual:

**T-00.1 — Conteo exacto de matches por archivo (RED)**

```powershell
# Conteo total de matches por archivo
Select-String -Path "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\*" -Pattern "Reformas 360|REFORMAS 360|reformas360|BNC" -CaseSensitive:$false -Recurse |
  Group-Object Path |
  Select-Object Count, Name |
  Sort-Object Count -Descending
```

Salida esperada: tabla con 93 entradas, sumadas en varios cientos de matches.

**T-00.2 — Captura HTML/JSON de evidencia**

```powershell
# Guardar el output a RED_REPORT
$baseline = Select-String -Path "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\*" -Pattern "Reformas 360|REFORMAS 360|reformas360|BNC" -CaseSensitive:$false -Recurse
$baseline | Select-Object LineNumber, Line, Path | Out-File "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\RED_REPORT-baseline.txt" -Encoding UTF8
```

**T-00.3 — Backup de seguridad (pre-cambio)**

```powershell
# Crear copia de seguridad de los archivos a modificar
$src = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC"
$dst = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\BACKUP-pre-brand-001"
New-Item -ItemType Directory -Path $dst -Force | Out-Null

Get-ChildItem -Path $src -Recurse -File |
  Where-Object { $_.FullName -notlike "*\BACKUP-pre-brand-001\*" -and $_.FullName -notlike "*\.git\*" -and $_.FullName -notlike "*\node_modules\*" } |
  Where-Object { $_.FullName -notin @(
    "logo-symbol.svg","logo-symbol--inverted.svg","logo-symbol--negative.svg","logo-symbol--orange.svg","logo-symbol--white.svg"
  )} |
  ForEach-Object {
    $rel = $_.FullName.Substring($src.Length)
    $target = Join-Path $dst $rel
    $targetDir = Split-Path $target -Parent
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    Copy-Item $_.FullName $target -Force
  }
```

**T-00.4 — Captura visual del header actual (mobile + desktop)**

Esto se hace con Chrome DevTools MCP o Playwright MCP. Solo es evidencia, no es test funcional. Se adjuntan a `RED-screenshots/`.

---

## 4. Phase 1 — Script de transformación (PHASE 5 = GREEN)

### T-01.1 — Crear el script PowerShell atómico

Archivo: `c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\apply-brand-rename.ps1`

```powershell
#Requires -Version 5.1
<#
.SYNOPSIS
  Aplica el rebranding "Reformas 360 BNC" → "Reforma 360 BCN" en archivos seleccionados.
.DESCRIPTION
  Script atómico con transacción lógica. Si algo falla, aborta y reporta.
  Hace los reemplazos en orden seguro (de más específico a más general).
  Solo procesa extensiones de texto (no binarios).
#>
param(
    [string]$Root = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC",
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

# Extensiones válidas (solo texto, no binarios)
$validExt = @(".html", ".htm", ".json", ".js", ".css", ".md", ".svg", ".txt", ".ps1", ".xml", ".yml", ".yaml")

# Exclusiones explícitas
$excludePaths = @(
    "\.git\",
    "\BACKUP-pre-brand-001\",
    "\node_modules\",
    "\RED-screenshots\",
    "\VERIFY-screenshots\",
    "\verify-screenshots\",
    "\RED_REPORT-baseline.txt",
    "\apply-brand-rename.ps1"
)

# Excluir SVGs del logo (no se tocan - R5)
$excludeFiles = @(
    "logo-symbol.svg",
    "logo-symbol--inverted.svg",
    "logo-symbol--negative.svg",
    "logo-symbol--orange.svg",
    "logo-symbol--white.svg"
)

# Tabla de reemplazos (orden importa: de más específico a más general)
$replacements = @(
    @{ From = "Reformas 360 BNC"; To = "Reforma 360 BCN" },
    @{ From = "REFORMAS 360 BNC"; To = "REFORMA 360 BCN" },
    @{ From = "reformas360bnc";    To = "reforma360bcn"    },
    @{ From = "REFORMAS360BNC";    To = "REFORMA360BCN"    }
    # NO incluimos "BNC" suelto — eso se hace manualmente si aparece
)

Write-Host "[brand-001] Iniciando rebranding atómico..."
Write-Host "[brand-001] Root: $Root"
Write-Host "[brand-001] DryRun: $DryRun"

$files = Get-ChildItem -Path $Root -Recurse -File |
    Where-Object { $validExt -contains $_.Extension.ToLower() } |
    Where-Object {
        $rel = $_.FullName
        -not ($excludePaths | Where-Object { $rel -like "*$_*" })
    } |
    Where-Object { $excludeFiles -notcontains $_.Name }

Write-Host "[brand-001] Archivos a procesar: $($files.Count)"

$stats = @{
    Total       = $files.Count
    Modified    = 0
    TotalRepl   = 0
    Skipped     = 0
    Failed      = 0
    PerFile     = @()
}

foreach ($file in $files) {
    try {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        $original = $content
        $fileRepl = 0

        foreach ($r in $replacements) {
            $count = ([regex]::Matches($content, [regex]::Escape($r.From), [System.Text.RegularExpressions.RegexOptions]::IgnoreCase)).Count
            if ($count -gt 0) {
                $content = $content -replace [regex]::Escape($r.From), $r.To
                $fileRepl += $count
            }
        }

        if ($content -ne $original) {
            if (-not $DryRun) {
                [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
            }
            $stats.Modified++
            $stats.TotalRepl += $fileRepl
            $stats.PerFile += [PSCustomObject]@{
                File     = $file.FullName.Substring($Root.Length + 1)
                Replaces = $fileRepl
            }
            Write-Host "  [+] $($file.Name) ($fileRepl reemplazos)"
        } else {
            $stats.Skipped++
        }
    }
    catch {
        $stats.Failed++
        Write-Warning "  [!] FALLÓ: $($file.FullName) → $_"
    }
}

Write-Host ""
Write-Host "[brand-001] === RESUMEN ==="
Write-Host "  Archivos procesados: $($stats.Total)"
Write-Host "  Archivos modificados: $($stats.Modified)"
Write-Host "  Archivos sin cambios: $($stats.Skipped)"
Write-Host "  Archivos con error: $($stats.Failed)"
Write-Host "  Total reemplazos: $($stats.TotalRepl)"

# Guardar reporte
$stats.PerFile | Sort-Object Replaces -Descending |
    Export-Csv -Path "$Root\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\GREEN_REPORT-replacements.csv" -NoTypeInformation -Encoding UTF8

if ($DryRun) {
    Write-Host ""
    Write-Host "[brand-001] *** DRY RUN - no se modificó nada ***"
}
```

### T-01.2 — Validación de JSON post-cambio

```powershell
# Validar que todos los JSON siguen parseando
Get-ChildItem -Path "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC" -Recurse -Filter "*.json" |
    Where-Object { $_.FullName -notlike "*\BACKUP-*" } |
    ForEach-Object {
        try {
            Get-Content $_.FullName -Raw | ConvertFrom-Json | Out-Null
            Write-Host "  [OK] $($_.Name)"
        } catch {
            Write-Warning "  [BAD] $($_.FullName) → $_"
        }
    }
```

### T-01.3 — Validación de SVG post-cambio

```powershell
# Validar SVGs de og-image (no los del logo, que no se tocan)
$ogImage = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\landing\graphic\og-image.svg"
[xml]$xml = Get-Content $ogImage
Write-Host "og-image.svg parsea OK. Texto presente:"
($xml.svg | Select-String -Pattern "Reforma 360 BCN" -AllMatches).Matches.Count
```

---

## 5. Phase 2 — Validación de invariantes (PHASE 7 = VERIFY)

### T-02.1 — Greps de no-regresión

```powershell
$root = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC"

# Deben dar 0
Write-Host "=== NEGATIVOS (deben ser 0) ==="
@("Reformas 360", "REFORMAS 360", "reformas360", "REFORMAS360", "BNC S.L.") | ForEach-Object {
    $count = (Select-String -Path "$root\*" -Pattern $_ -CaseSensitive:$false -Recurse |
        Where-Object { $_.Path -notlike "*\BACKUP-*" -and $_.Path -notlike "*\RED_REPORT*" }).Count
    Write-Host "  $_ : $count"
}

# Deben dar >0
Write-Host ""
Write-Host "=== POSITIVOS (deben ser >0) ==="
@("Reforma 360 BCN", "reforma360bcn") | ForEach-Object {
    $count = (Select-String -Path "$root\*" -Pattern $_ -CaseSensitive:$false -Recurse |
        Where-Object { $_.Path -notlike "*\BACKUP-*" }).Count
    Write-Host "  $_ : $count"
}
```

### T-02.2 — Verificación de invariantes (cosas que NO debieron cambiar)

```powershell
# Dominio no debe cambiar en URLs públicas
$urlsQueDebenSeguirIgual = @(
    "https://reformas360bnc.com/",
    "reformas360bnc.com/graphic/og-image.svg"
)
# → grep debe encontrar estos matches
```

### T-02.3 — Capturas after (mobile + desktop)

Re-capturar header/footer y comparar visualmente que el nombre es el nuevo.

---

## 6. Phase 3 — Manejo del caso "BNC" suelto

Si tras aplicar T-01.1 el grep `BNC` (token aislado) sigue devolviendo matches, **NO se reemplaza ciego**. Se hace revisión manual:

```powershell
# Listar TODOS los matches de "BNC" que NO sean parte de "Reforma 360 BCN"
Select-String -Path "$root\*" -Pattern "BNC" -CaseSensitive:$false -Recurse |
    Where-Object { $_.Path -notlike "*\BACKUP-*" } |
    Where-Object { $_.Line -notmatch "Reforma 360 BCN" } |
    Select-Object Path, LineNumber, Line
```

Para cada match:

- Si es parte del nombre de marca (ej. un comentario que dice "logo BNC") → reemplazar a "BCN"
- Si es una abreviatura no relacionada → dejar como está y documentar en VERIFY_REPORT

---

## 7. Phase 4 — Rollback plan

Si algo sale mal durante GREEN:

```powershell
# Restaurar desde backup
$src = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC\DOCS\05_Proyecto\Implementacion_F5_Sprint_Brand_001\BACKUP-pre-brand-001"
$dst = "c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC"

Get-ChildItem -Path $src -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($src.Length)
    $target = Join-Path $dst $rel
    Copy-Item $_.FullName $target -Force
}
Write-Host "Rollback completado desde backup."
```

Si ya se había hecho commit, fallback a `git reset --hard HEAD~1` (pero R13 dice que no se commitea sin permiso, así que el backup local es la red de seguridad principal).

---

## 8. Complexity estimate

| Métrica | Valor |
|---------|-------|
| Archivos a modificar | ~90 (de 93; 3 son SVGs del logo excluidos) |
| LOC modificadas | ~500 strings (estimación, se confirma en GREEN_REPORT) |
| Riesgo | Bajo (es find/replace, no lógica) |
| Tiempo ejecución script | < 5 segundos |
| Tiempo total (incluye VERIFY) | ~15 minutos |

---

## 9. Testing strategy

| Tipo | Cómo | Quién |
|------|------|-------|
| Estático (greps) | PowerShell `Select-String` | Agente, en este sprint |
| JSON validation | `ConvertFrom-Json` | Agente |
| SVG validation | `[xml]` cast | Agente |
| Visual | Chrome DevTools MCP (capturas mobile 390 + desktop 1440) | Manuel + Agente |
| Lighthouse | DevTools > Lighthouse | Manuel (manual, fuera de este sprint) |
| axe | DevTools > axe extension | Manuel (manual, fuera de este sprint) |

**Nota:** Lighthouse y axe NO se ejecutan en este sprint porque no estamos tocando CSS/JS/comportamiento. Solo cambia texto. El DoD de Lighthouse se sigue considerando cumplido del sprint anterior.

---

## 10. Artifacts traceability

| Artifact | Path | Estado |
|----------|------|--------|
| SPEC | [SPEC-F5-SPRINT-BRAND-001.md](SPEC-F5-SPRINT-BRAND-001.md) | ✅ Creado |
| PLAN | [implementation-plan-F5-SPRINT-BRAND-001.md](implementation-plan-F5-SPRINT-BRAND-001.md) | ⏳ Este doc |
| RED_REPORT | [RED_REPORT-F5-SPRINT-BRAND-001.md](RED_REPORT-F5-SPRINT-BRAND-001.md) | ⏳ Pendiente |
| GREEN_REPORT | [GREEN_REPORT-F5-SPRINT-BRAND-001.md](GREEN_REPORT-F5-SPRINT-BRAND-001.md) | ⏳ Pendiente |
| VERIFICATION_REPORT | [VERIFICATION_REPORT-F5-SPRINT-BRAND-001.md](VERIFICATION_REPORT-F5-SPRINT-BRAND-001.md) | ⏳ Pendiente |
| Script de rename | [apply-brand-rename.ps1](apply-brand-rename.ps1) | ⏳ Pendiente |
| Backup | [BACKUP-pre-brand-001/](BACKUP-pre-brand-001/) | ⏳ Pendiente |
| Capturas before/after | [RED-screenshots/](RED-screenshots/) y [VERIFY-screenshots/](VERIFY-screenshots/) | ⏳ Pendiente |

---

## 11. Orden de ejecución (timeline)

```
1. Manuel aprueba este PLAN
2. Agente ejecuta T-00.1 (baseline greps)
3. Agente ejecuta T-00.2 (guarda baseline a RED_REPORT)
4. Agente ejecuta T-00.3 (backup completo)
5. Agente ejecuta T-00.4 (capturas before)
6. Agente crea apply-brand-rename.ps1 (T-01.1)
7. Agente ejecuta T-01.1 con -DryRun primero (verifica conteo esperado)
8. Agente ejecuta T-01.1 sin -DryRun (aplica cambios reales)
9. Agente ejecuta T-01.2 (validar JSONs)
10. Agente ejecuta T-01.3 (validar SVG og-image)
11. Agente ejecuta T-02.1 (greps de no-regresión)
12. Agente ejecuta T-02.2 (verificar invariantes)
13. Agente ejecuta Phase 3 (manejo de "BNC" suelto si aplica)
14. Agente ejecuta T-02.3 (capturas after)
15. Agente genera VERIFICATION_REPORT
16. Agente entrega comando git commit (NO ejecuta, R13)
17. Manuel revisa y aprueba commit
```

---

## 12. Aprobación

| Rol | Nombre | Fecha | Estado |
|-----|--------|-------|--------|
| Autor | Agente (Trae IDE) | 2026-07-09 | BORRADOR |
| Project owner | Manuel | — | ⏳ PENDIENTE |
