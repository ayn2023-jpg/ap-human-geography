param([string]$Output = "Atlas-Windows.exe")

$ErrorActionPreference = "Stop"
$compiler = Join-Path $env:WINDIR "Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$page = Join-Path $PSScriptRoot "../public/downloads/atlas-complete.html"
$source = Join-Path $PSScriptRoot "AtlasLauncher.cs"

& $compiler /nologo /target:winexe /platform:anycpu /reference:System.Windows.Forms.dll "/out:$Output" "/resource:$page,Atlas.Offline" $source
if ($LASTEXITCODE -ne 0) { throw "Atlas compilation failed." }
