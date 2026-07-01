const prompt = require("prompt-sync")();
const SistemaController = require("./SistemaController");

const sistema = new SistemaController();

while (true) {
    console.log(`
=================================
   SISTEMA DE BICICLETAS
=================================
1 - Cadastrar estação
2 - Cadastrar bicicleta
3 - Registrar empréstimo
4 - Registrar devolução
5 - Listar todas as bikes
6 - Listar estações
7 - Transferir bicicleta
8 - Listar disponíveis
9 - Remover estação [NOVO]
10 - Sair`);

    const opcao = prompt("Escolha uma opção: ");

    if (opcao === "1") {
        const nome = prompt("Nome da estação: ");
        const local = prompt("Localização: ");
        const vagas = prompt("Quantidade de vagas: ");
        sistema.cadastrarEstacao(nome, local, vagas);
    } 
    else if (opcao === "2") {
        const modelo = prompt("Modelo da bike: ");
        const estacao = prompt("Nome da estação: ");
        sistema.cadastrarBicicleta(modelo, estacao);
    } 
    else if (opcao === "3") {
        const modelo = prompt("Modelo da bike: ");
        sistema.alterarStatusBike(modelo, "Disponível", "Emprestada", "Bicicleta emprestada.");
    } 
    else if (opcao === "4") {
        const modelo = prompt("Modelo da bike: ");
        sistema.alterarStatusBike(modelo, "Emprestada", "Disponível", "Bicicleta devolvida.");
    } 
    else if (opcao === "5") {
        sistema.listarBicicletas(false);
    } 
    else if (opcao === "6") {
        sistema.listarEstacoes();
    } 
    else if (opcao === "7") {
        const modelo = prompt("Modelo da bike: ");
        const origem = prompt("Estação de origem: ");
        const destino = prompt("Estação de destino: ");
        sistema.transferirBicicleta(modelo, origem, destino);
    } 
    else if (opcao === "8") {
        sistema.listarBicicletas(true);
    } 
    else if (opcao === "9") {
        const estacao = prompt("Nome da estação a ser removida: ");
        sistema.removerEstacao(estacao);
    }
    else if (opcao === "10") {
        console.log("Encerrando sistema. Até mais!");
        break; // Quebra o loop e fecha o programa
    } 
    else {
        console.log("Opção inválida.");
    }
}