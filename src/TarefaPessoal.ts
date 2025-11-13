import { Tarefa } from "./Tarefa";
import { TipoTarefa } from "./TipoTarefa";

export class TarefaPessoal extends Tarefa {

    constructor(titulo: string, descricao: string, dataVencimento: Date) {
        super(titulo, descricao, dataVencimento, TipoTarefa.PESSOAL);
    }

    // poliformismo
    public exibirDetalhes(): void {
        console.log("--- TAREFA PESSOAL ---");
        console.log(`Título: ${this.titulo}`);
        console.log(`Descrição: ${this.descricao}`);
        console.log(`Vencimento: ${this.dataVencimento.toLocaleDateString()}`);
        console.log(`Status: ${this.status}`);
        console.log("------------------------");
    }
}