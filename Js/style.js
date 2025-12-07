function gerarTabuada() {
    // 1. Captura dos elementos
    const multiplicandoInput = document.getElementById('multiplicando');
    const maxMultiplicadorInput = document.getElementById('maxMultiplicador');
    const resultadoDiv = document.getElementById('resultado-tabuada')

    // 2. Limpa o resultado anterior antes de qualquer processamento
    resultadoDiv.innerHTML = '';

    // 3. Conversão e Validação (Usando const para variáveis que não mudam)
    const multiplicando = parseInt(multiplicandoInput.value);
    const maxMultiplicador = parseInt(maxMultiplicadorInput.value);

    if (isNaN(multiplicando) || multiplicando < 1 || isNaN(maxMultiplicador) || maxMultiplicador < 1) {
        resultadoDiv.innerHTML = '<div class="list-group-item list-group-item-danger"><i class="bi bi-exclamation-triangle-fill"></i> Por favor, insira números válidos maiores que zero.</div>';
        // Interrompe a função em caso de erro
        return; 
    }

    let listaHTML = '';

    // 4. Geração da Tabuada
    for (let i = 1; i <= maxMultiplicador; i++) {
        const resultado = multiplicando * i;

        // Usa Template String (crases) para facilitar a leitura do HTML
        const linha = `<div class="list-group-item">${multiplicando} x ${i} = ${resultado}</div>`;

        listaHTML += linha;
    }

    resultadoDiv.innerHTML = listaHTML
}
