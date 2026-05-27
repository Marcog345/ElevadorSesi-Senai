// Lógica de Automação do Controlador - SESI/SENAI v2.0
let cargaAtual = 0;
const limiteCarga = 400;

// Mapeamento dos elementos da interface
const elementoPeso = document.getElementById('peso');
const elementoAlerta = document.getElementById('alerta-sobrecarga');

// Mapeamento dos botões (para desabilitar todos na sobrecarga)
const btnAdd10 = document.getElementById('btn-add-10');
const btnAdd50 = document.getElementById('btn-add-50');
const btnAdd100 = document.getElementById('btn-add-100');


// Função Principal que verifica o estado e atualiza a IHM
function atualizarInterface() {
    elementoPeso.innerText = cargaAtual;
    
    // Regra de Negócio: Se atingir 400kg ou mais
    if (cargaAtual >= limiteCarga) {
        elementoAlerta.style.display = 'block';     // Mostra alerta visual
        elementoPeso.style.color = '#dc3545';       // Muda cor do peso para vermelho
        
        // Bloqueia TOTAL o elevador desabilitando todos os botões de carga
        btnAdd10.disabled = true;
        btnAdd50.disabled = true;
        btnAdd100.disabled = true;
    } else {
        elementoAlerta.style.display = 'none';      // Limpa alerta
        elementoPeso.style.color = '#333';          // Retorna a cor original
        
        // Habilita os botões novamente
        btnAdd10.disabled = false;
        btnAdd50.disabled = false;
        btnAdd100.disabled = false;
    }
}

// --- Funções de Simulação de Entrada ---

function adicionarCarga10() {
    if (cargaAtual < limiteCarga) {
        cargaAtual += 10;
        atualizarInterface();
    }
}

function adicionarCarga50() {
    if (cargaAtual < limiteCarga) {
        cargaAtual += 50;
        atualizarInterface();
    }
}

function adicionarCarga100() {
    if (cargaAtual < limiteCarga) {
        cargaAtual += 100;
        atualizarInterface();
    }
}

// --- Função de Reset ---
function resetarCarga() {
    cargaAtual = 0;
    atualizarInterface();
}