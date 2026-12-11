const btnDiminuirFonte = document.getElementById("btnDiminuirFonte");
const btnAumentarFonte = document.getElementById("btnAumentarFonte");
const btnVoltarAoNormal = document.getElementById("btnVoltarAoNormal");
const btnMudarContraste = document.getElementById("btnMudarContraste");
const btnFiltroVisual = document.getElementById("btnFiltroVisual");
const anoAtual = document.getElementById("anoAtual");
const formContato = document.getElementById("form-contato");
const statusFormulario = document.getElementById("status-formulario");
const html = document.documentElement;

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

function aplicarTamanhoFonte(){
    html.style.fontSize = `${tamanhoFontePercentual}%`;
}

btnDiminuirFonte?.addEventListener('click', () => {
    if(tamanhoFontePercentual > MIN_FONTE)
        {
        tamanhoFontePercentual -= PASSO_FONTE;
        aplicarTamanhoFonte();
    }
})

btnAumentarFonte?.addEventListener('click', () => {
    if(tamanhoFontePercentual < MAX_FONTE)
        {
        tamanhoFontePercentual += PASSO_FONTE;
        aplicarTamanhoFonte();
    }
})

btnVoltarAoNormal?.addEventListener('click', () => {
    tamanhoFontePercentual = 100;
    aplicarTamanhoFonte()
})

btnMudarContraste?.addEventListener('click', () => {
    const ligado = !html.hasAttribute("data-theme");
    if(ligado){
    html.dataset.theme = "high-contrast";
    } else {
    html.removeAttribute("data-theme");
    }
    btnMudarContraste.setAttribute("aria-pressed", String(ligado));
})

btnFiltroVisual?.addEventListener('click', () => {
    const ligado = !html.hasAttribute("data-filter");
    if(ligado){
    html.dataset.filter = "imagens";
    } else {
    html.removeAttribute("data-filter");
    }
    btnFiltroVisual.setAttribute("aria-pressed", String(ligado));
})

if(anoAtual){
    anoAtual.textContent = new Date().getFullYear();
}

formContato?.addEventListener('submit', (evento) => {
    evento.preventDefault();
    if(statusFormulario){
        statusFormulario.textContent = "Solicitação enviada! Retornaremos em até 2 dias úteis.";
    }
    formContato.reset();
})
