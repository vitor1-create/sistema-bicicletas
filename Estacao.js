class Estacao {
    constructor(nome, localizacao, vagas) {
        this.nome = nome;
        this.localizacao = localizacao;
        this.vagas = Number(vagas);
        this.bicicletas = [];
    }

    adicionarBicicleta(bike) {
        if (this.bicicletas.length < this.vagas) {
            this.bicicletas.push(bike);
            return true;
        }
        return false;
    }

    removerBicicleta(modelo) {
        const index = this.bicicletas.findIndex(b => b.modelo === modelo);
        if (index !== -1) {
            
            return this.bicicletas.splice(index, 1)[0]; 
        }
        return null;
    }
}

module.exports = Estacao;