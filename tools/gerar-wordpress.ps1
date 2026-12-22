# Gera wordpress/quiz-wordpress.html: o quiz inteiro em um só código, para colar
# em um bloco "HTML personalizado" do WordPress.
#
# Como usar (PowerShell, na pasta do projeto):
#   powershell -ExecutionPolicy Bypass -File tools\gerar-wordpress.ps1
#
# Rode de novo sempre que alterar index.html, styles.css, quiz-data.js, quiz-logic.js ou app.js,
# e cole o código novo no WordPress no lugar do antigo.
#
# O quiz fica dentro de uma área isolada (Shadow DOM): o tema do WordPress não altera o visual
# do quiz e o CSS do quiz não altera o resto do site.

$ErrorActionPreference = "Stop"
$dir = Split-Path $PSScriptRoot -Parent
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Read-Source($name) {
  [IO.File]::ReadAllText((Join-Path $dir $name), $utf8)
}

$index = Read-Source "index.html"
$html = [regex]::Match($index, '(?s)<main class="quiz-app">.*?</main>').Value
$fonts = [regex]::Match($index, '<link href="https://fonts\.googleapis\.com/css2[^>]*>').Value
if (-not $html -or -not $fonts) { throw "Não encontrei o <main> ou a fonte no index.html." }

# Dentro da área isolada, :root e body viram :host (o próprio quiz).
$css = Read-Source "styles.css"
$css = [regex]::Replace($css, '(?m)^(:root|body) \{', ':host {')
$css += @'

/* Versão WordPress: mesmo layout do site normal (cabeçalho fixo e barra de ponta a ponta).
   Quando a pessoa está logada, o cabeçalho desce para baixo da barra preta do WordPress. */
:host {
  display: block;
}
.quiz-header {
  top: var(--vsv-admin-bar, 0px);
}
'@

$pageCss = @'
html, body { overflow-x: hidden; overflow-x: clip; }
#vsv-quiz { display: block; width: 100vw !important; max-width: 100vw !important; margin: 0 0 0 calc(50% - 50vw) !important; padding: 0 !important; }
body.admin-bar #vsv-quiz { --vsv-admin-bar: 32px; }
@media (max-width: 782px) { body.admin-bar #vsv-quiz { --vsv-admin-bar: 46px; } }
@media (max-width: 600px) { body.admin-bar #vsv-quiz { --vsv-admin-bar: 0px; } }
'@
$fontUrl = [regex]::Match($fonts, 'href="([^"]+)"').Groups[1].Value

# Texto -> string JavaScript segura (sem "<", para nada ser lido como HTML pela página).
function ConvertTo-JsString($s) {
  $s = ($s -replace "`r", "").Replace('\', '\\').Replace('"', '\"').Replace("`n", '\n').Replace('<', '\u003c')
  $s = $s.Replace([string][char]0x2028, '\u2028').Replace([string][char]0x2029, '\u2029')
  return '"' + $s + '"'
}

# Remove comentários de linha inteira (otimizadores podem juntar linhas e quebrar o código).
$js = (Read-Source "quiz-data.js") + "`n" + (Read-Source "quiz-logic.js") + "`n" + (Read-Source "app.js")
$js = (($js -replace "`r", "") -split "`n" | Where-Object { $_ -notmatch '^\s*//' }) -join "`n"
if ($js -match '</script|/\*') { throw "O JavaScript contém '</script' ou '/*', que podem quebrar o código colado." }

# Tudo (estilo, HTML e fonte) vai dentro do script, marcado para plugins de otimização
# (LiteSpeed, WP Rocket, Cloudflare...) não mexerem. Sem isso, o LiteSpeed tirava o estilo do quiz.
$out = @"
<!-- Quiz Viva Sem Varizes: cole TUDO isto em um bloco "HTML personalizado" do WordPress. -->
<!-- Gerado por tools/gerar-wordpress.ps1. Não edite aqui: altere os arquivos do quiz e gere de novo. -->
<div id="vsv-quiz"></div>
<script data-no-optimize="1" data-no-minify="1" data-no-defer="1" data-cfasync="false" nowprocket>
(function () {
var host = document.getElementById("vsv-quiz");
if (!host || host.shadowRoot) return;
var fonts = document.createElement("link");
fonts.rel = "stylesheet";
fonts.href = $(ConvertTo-JsString $fontUrl);
document.head.appendChild(fonts);
var pageStyle = document.createElement("style");
pageStyle.textContent = $(ConvertTo-JsString $pageCss);
document.head.appendChild(pageStyle);
var QUIZ_ROOT = host.attachShadow({ mode: "open" });
QUIZ_ROOT.innerHTML = "\u003cstyle>" + $(ConvertTo-JsString $css) + "\u003c/style>" + $(ConvertTo-JsString $html);
$js
})();
</script>
"@

# Sem linhas em branco: o WordPress pode transformar linhas em branco em parágrafos e quebrar o código.
$lines = ($out -replace "`r", "") -split "`n" | Where-Object { $_.Trim() -ne "" }
$outDir = Join-Path $dir "wordpress"
New-Item -ItemType Directory -Force $outDir | Out-Null
$outFile = Join-Path $outDir "quiz-wordpress.html"
[IO.File]::WriteAllText($outFile, ($lines -join "`n") + "`n", $utf8)
Write-Output "Gerado: $outFile"
