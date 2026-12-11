const btnDiminuirFonte = document.getElementById("btnDiminuirFonte");
const btnAumentarFonte = document.getElementById("btnAumentarFonte");
const btnVoltarAoNormal = document.getElementById("btnVoltarAoNormal");
const btnMudarContraste = document.getElementById("btnMudarContraste");
const html = document.documentElement;

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

function aplicarTamanhoFonte(){
    document.body.style.fontSize = `${tamanhoFontePercentual}%`;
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
    if(!html.hasAttribute("data-theme")){
    html.dataset.theme = "high-contrast";
    } else {
    html.removeAttribute("data-theme");
    }
})