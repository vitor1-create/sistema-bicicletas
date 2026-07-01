const Bicicleta = require("./Bicicleta");
const Estacao = require("./Estacao");

class SistemaController {
    constructor() {
        this.estacoes = []; 
    }

    cadastrarEstacao(nome, localizacao, vagas) {
        this.estacoes.push(new Estacao(nome, localizacao, vagas));
        console.log("Estação cadastrada com sucesso!");
    }

    removerEstacao(nomeEstacao) {
        const index = this.estacoes.findIndex(e => e.nome === nomeEstacao);
        if (index === -1) {
            return console.log("Estação não encontrada.");
        }
        
        if (this.estacoes[index].bicicletas.length > 0) {
            return console.log("Não é possível remover uma estação que ainda possui bicicletas!");
        }

        this.estacoes.splice(index, 1);
        console.log("Estação removida com sucesso!");
    }

    cadastrarBicicleta(modelo, nomeEstacao) {
        const estacao = this.estacoes.find(e => e.nome === nomeEstacao);
        if (!estacao) return console.log("Estação não encontrada.");

        if (estacao.adicionarBicicleta(new Bicicleta(modelo))) {
            console.log("Bicicleta cadastrada na estação.");
        } else {
            console.log("Estação sem vagas.");
        }
    }

    listarEstacoes() {
        console.log("\nESTAÇÕES");
        if (this.estacoes.length === 0) return console.log("Nenhuma estação cadastrada.");
        
        this.estacoes.forEach((e, i) => {
            console.log(`${i + 1}. Nome: ${e.nome} | Local: ${e.localizacao} | Vagas: ${e.vagas} | Bikes: ${e.bicicletas.length}`);
        });
    }

    listarBicicletas(apenasDisponiveis = false) {
        console.log(apenasDisponiveis ? "\nDISPONÍVEIS" : "\nTODAS AS BICICLETAS");
        let encontrou = false;

        this.estacoes.forEach(estacao => {
            estacao.bicicletas.forEach(bike => {
                if (!apenasDisponiveis || bike.status === "Disponível") {
                    encontrou = true;
                    console.log(`- Modelo: ${bike.modelo} | Status: ${bike.status} | Estação: ${estacao.nome}`);
                }
            });
        });
        if (!encontrou) console.log("Nenhuma bicicleta encontrada.");
    }

    alterarStatusBike(modelo, statusAtual, novoStatus, msgSucesso) {
        for (const estacao of this.estacoes) {
            const bike = estacao.bicicletas.find(b => b.modelo === modelo && b.status === statusAtual);
            if (bike) {
                bike.status = novoStatus;
                console.log(`${msgSucesso}`);
                return;
            }
        }
        console.log("Bicicleta não encontrada ou indisponível.");
    }

    transferirBicicleta(modelo, origemNome, destinoNome) {
        const origem = this.estacoes.find(e => e.nome === origemNome);
        const destino = this.estacoes.find(e => e.nome === destinoNome);

        if (!origem || !destino) return console.log("Estação inválida.");
        if (destino.bicicletas.length >= destino.vagas) return console.log("Estação destino cheia.");

        const bike = origem.removerBicicleta(modelo);
        if (!bike) return console.log("Bicicleta não encontrada nesta estação.");

        destino.adicionarBicicleta(bike);
        console.log("Bicicleta transferida com sucesso.");
    }
}


module.exports = SistemaController;