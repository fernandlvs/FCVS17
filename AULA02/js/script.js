function alterarTexto() {
    const paragrafo = document.getElementById('alterar-texto');
    paragrafo.innerText = "Novo texto";
}

function atualizarPagina() {
    location.reload();
}

function mudarCorTexto() {
    const inputCor = document.getElementById('seletor-cor');
    const texto = document.getElementById('texto-colorido');
    texto.style.color = inputCor.value;
}

let valorContador = 0;

const elementoContador = document.getElementById('contador');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnResetar = document.getElementById('btn-resetar');

btnAdicionar.addEventListener('click', () => {
    valorContador++; 
    elementoContador.textContent = valorContador; 
});

btnResetar.addEventListener('click', () => {
    valorContador = 0; 
    elementoContador.textContent = valorContador; 
});

function mudarFiltro(tipoFiltro) {
    
    const imgOriginal = document.getElementById('img-original');
    const imgFiltro1 = document.getElementById('img-filtro1');
    const imgFiltro2 = document.getElementById('img-filtro2');

    imgOriginal.classList.add('d-none');
    imgOriginal.classList.remove('d-block');
    
    imgFiltro1.classList.add('d-none');
    imgFiltro1.classList.remove('d-block');
    
    imgFiltro2.classList.add('d-none');
    imgFiltro2.classList.remove('d-block');

    if (tipoFiltro === 'filtro1') {
        imgFiltro1.classList.remove('d-none');
        imgFiltro1.classList.add('d-block');
    } else if (tipoFiltro === 'filtro2') {
        imgFiltro2.classList.remove('d-none');
        imgFiltro2.classList.add('d-block');
    } else if (tipoFiltro === 'original') {
        imgOriginal.classList.remove('d-none');
        imgOriginal.classList.add('d-block');
    }
}

function calcular() {
    
    const v1 = parseFloat(document.getElementById('valor1').value);
    const v2 = parseFloat(document.getElementById('valor2').value);
    const operacao = document.getElementById('operacao').value;
    const campoResultado = document.getElementById('resultado-calc');

    if (isNaN(v1) || !isFinite(v1) || isNaN(v2) || !isFinite(v2)) {
        campoResultado.value = "Por favor, digite números válidos.";
        return;
    }

    let resultado = 0;

    switch (operacao) {
        case 'somar':
            resultado = v1 + v2;
            break;
        case 'subtrair':
            resultado = v1 - v2;
            break;
        case 'multiplicar':
            resultado = v1 * v2;
            break;
        case 'dividir':
            if (v2 === 0) {
                campoResultado.value = "Erro: Divisão por zero";
                return;
            }
            resultado = v1 / v2;
            break;
        default:
            resultado = "Operação inválida";
    }

    campoResultado.value = resultado;
}

function limparCalculadora() {
    document.getElementById('valor1').value = '';
    document.getElementById('valor2').value = '';
    document.getElementById('operacao').value = 'somar'; 
    document.getElementById('resultado-calc').value = '';
}




