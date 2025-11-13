import { Tarefa } from "./Tarefa";
import { TipoTarefa } from "./TipoTarefa";

export class TarefaTrabalho extends Tarefa {

    constructor(titulo: string, descricao: string, dataVencimento: Date) {
        super(titulo, descricao, dataVencimento, TipoTarefa.TRABALHO);
    }

    // polimorfismo
    public exibirDetalhes(): void {
        console.log("--- TAREFA DE TRABALHO ---");
        console.log(`Título: ${this.titulo}`);
        console.log(`Descrição: ${this.descricao}`);
        console.log(`Vencimento: ${this.dataVencimento.toLocaleDateString()}`);
        console.log(`Status: ${this.status}`);
        console.log("----------------------------");
    }
}