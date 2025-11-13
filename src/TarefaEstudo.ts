import { Tarefa } from "./Tarefa";
import { TipoTarefa } from "./TipoTarefa";

export class TarefaEstudo extends Tarefa {

    constructor(titulo: string, descricao: string, dataVencimento: Date) {
        super(titulo, descricao, dataVencimento, TipoTarefa.ESTUDO);
    }

    // poliformismo
    public exibirDetalhes(): void {
        console.log("--- TAREFA DE ESTUDO ---");
        console.log(`Título: ${this.titulo}`);
        console.log(`Descrição: ${this.descricao}`);
        console.log(`Vencimento: ${this.dataVencimento.toLocaleDateString()}`);
        console.log(`Status: ${this.status}`);
        console.log("--------------------------");
    }
}