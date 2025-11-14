// Espera o DOM carregar antes de executar qualquer código
document.addEventListener('DOMContentLoaded', () => {

    // ========== PARTE 1: LÓGICA DE NAVEGAÇÃO (O CÉREBRO) ==========

    const navButtons = document.querySelectorAll('.nav-button');
    const toolContents = document.querySelectorAll('.tool-content');

    // Adiciona um 'click' listener para cada botão da navegação
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Pega o ID da ferramenta alvo (ex: "tool-media") do atributo 'data-tool'
            const targetToolId = button.dataset.tool;

            // 1. Remove a classe 'active' de TODOS os botões
            navButtons.forEach(btn => btn.classList.remove('active'));
            // 2. Adiciona a classe 'active' APENAS no botão clicado
            button.classList.add('active');

            // 3. Esconde TODAS as ferramentas
            toolContents.forEach(tool => tool.classList.remove('active'));
            // 4. Mostra APENAS a ferramenta alvo
            document.getElementById(targetToolId).classList.add('active');
        });
    });

    // ========== PARTE 2: LÓGICA DA CALCULADORA DE MÉDIA ==========
    const calcularMediaBtn = document.getElementById('calcularMediaBtn');
    
    calcularMediaBtn.addEventListener('click', () => {
        const nota1 = parseFloat(document.getElementById('nota1').value) || 0;
        const nota2 = parseFloat(document.getElementById('nota2').value) || 0;
        const nota3 = parseFloat(document.getElementById('nota3').value) || 0;
        const nota4 = parseFloat(document.getElementById('nota4').value) || 0;
        
        const media = (nota1 + nota2 + nota3 + nota4) / 4;
        const resultadoDiv = document.getElementById('mediaResultado');
        
        resultadoDiv.innerHTML = `Sua média é: <strong>${media.toFixed(1)}</strong>`;
        
        if (media >= 7) {
            resultadoDiv.innerHTML += ' <span style="color: green;">(Aprovado)</span>';
        } else {
            resultadoDiv.innerHTML += ' <span style="color: red;">(Reprovado)</span>';
        }
    });

    // ========== PARTE 3: LÓGICA DA TABUADA (SEU PROJETO!) ==========
    const gerarTabuadaBtn = document.getElementById('gerarBotao');
    
    gerarTabuadaBtn.addEventListener('click', () => {
        const numeroInput = document.getElementById('numeroInput');
        const limiteInput = document.getElementById('limiteInput');
        const containerResultado = document.getElementById('tabuadaResultado');
        const pMensagemErro = document.getElementById('tabuadaErro');

        containerResultado.innerHTML = '';
        pMensagemErro.textContent = '';
        
        const numero = parseInt(numeroInput.value);
        const limite = parseInt(limiteInput.value);

        if (isNaN(numero) || isNaN(limite) || numero <= 0 || limite <= 0) {
            pMensagemErro.textContent = 'Por favor, use números positivos válidos.';
            return;
        }
        
        for (let i = 1; i <= limite; i++) {
            const resultado = numero * i;
            const linhaTexto = `${numero} x ${i} = ${resultado}`;
            const paragrafo = document.createElement('p');
            paragrafo.textContent = linhaTexto;
            containerResultado.appendChild(paragrafo);
        }
    });

    // ========== PARTE 4: LÓGICA DO TIMER POMODORO ==========
    const timerDisplay = document.getElementById('pomodoro-timer');
    const startBtn = document.getElementById('pomoStartBtn');
    const pauseBtn = document.getElementById('pomoPauseBtn');
    const resetBtn = document.getElementById('pomoResetBtn');

    let timerInterval;
    let tempoTotalSegundos = 25 * 60; // 25 minutos
    let rodando = false;

    function atualizarDisplay() {
        const minutos = Math.floor(tempoTotalSegundos / 60);
        const segundos = tempoTotalSegundos % 60;
        timerDisplay.textContent = `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
    }

    startBtn.addEventListener('click', () => {
        if (rodando) return; // Não faz nada se já estiver rodando
        rodando = true;
        
        timerInterval = setInterval(() => {
            if (tempoTotalSegundos <= 0) {
                clearInterval(timerInterval);
                rodando = false;
                alert("Pomodoro completo! Hora de descansar.");
                return;
            }
            tempoTotalSegundos--;
            atualizarDisplay();
        }, 1000); // 1000ms = 1 segundo
    });

    pauseBtn.addEventListener('click', () => {
        clearInterval(timerInterval); // Para o intervalo
        rodando = false;
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        rodando = false;
        tempoTotalSegundos = 25 * 60; // Reseta para 25 min
        atualizarDisplay();
    });

    // ========== PARTE 5: LÓGICA DA LISTA DE TAREFAS (TO-DO) ==========
    const todoInput = document.getElementById('todoInput');
    const todoAddBtn = document.getElementById('todoAddBtn');
    const todoListContainer = document.getElementById('todoListContainer');

    todoAddBtn.addEventListener('click', adicionarTarefa);
    
    // Permite adicionar com "Enter"
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            adicionarTarefa();
        }
    });

    function adicionarTarefa() {
        const textoTarefa = todoInput.value.trim(); // .trim() remove espaços em branco

        if (textoTarefa === '') {
            alert('Por favor, escreva uma tarefa.');
            return;
        }

        // 1. Criar o <li> (o item da lista)
        const li = document.createElement('li');
        
        // 2. Criar o <span> para o texto
        const spanTexto = document.createElement('span');
        spanTexto.textContent = textoTarefa;
        // Adiciona evento para marcar como concluído
        spanTexto.addEventListener('click', () => {
            li.classList.toggle('completed');
        });

        // 3. Criar o botão de deletar
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'X';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            todoListContainer.removeChild(li); // Remove o item da lista
        });

        // 4. Juntar tudo
        li.appendChild(spanTexto);
        li.appendChild(deleteBtn);
        todoListContainer.appendChild(li);

        // 5. Limpar o input
        todoInput.value = '';
    }
});