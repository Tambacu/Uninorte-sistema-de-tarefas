import { Tarefa } from "./Tarefa";
import { StatusTarefa } from "./StatusTarefa";
import { TipoTarefa } from "./TipoTarefa";

// a classe GerenciadoTarefas encapsula a lista de tarefas e fornece métodos públicos para interagir com ela
export class GerenciadorTarefas {

    private tarefas: Tarefa[] = [];

    public adicionarTarefa(tarefa: Tarefa): void {
        this.tarefas.push(tarefa);
        console.log(`\nTarefa "${tarefa.getTitulo()}" adicionada com sucesso!`);
    }

    public marcarTarefaConcluida(titulo: string): void {
        const tarefa = this.buscarTarefaPorTitulo(titulo);
        if (tarefa) {
            tarefa.marcarConcluida();
        } else {
            console.log("\nErro: Tarefa não encontrada.");
        }
    }

    public listarPorStatus(status: StatusTarefa): void {
        console.log(`\n--- LISTANDO TAREFAS POR STATUS: ${status} ---`);
        const filtradas = this.tarefas.filter(t => t.getStatus() === status);

        if (filtradas.length === 0) {
            console.log("Nenhuma tarefa encontrada com este status.");
            return;
        }

        filtradas.forEach(tarefa => tarefa.exibirDetalhes());
    }

    public listarPorTipo(tipo: TipoTarefa): void {
        console.log(`\n--- LISTANDO TAREFAS POR TIPO: ${tipo} ---`);
        const filtradas = this.tarefas.filter(t => t.getTipo() === tipo);

        if (filtradas.length === 0) {
            console.log("Nenhuma tarefa encontrada com este tipo.");
            return;
        }

        filtradas.forEach(tarefa => tarefa.exibirDetalhes());
    }

    public listarTodas(): void {
        console.log(`\n--- TODAS AS TAREFAS ---`);
        if (this.tarefas.length === 0) {
            console.log("Nenhuma tarefa cadastrada.");
            return;
        }
        this.tarefas.forEach(tarefa => tarefa.exibirDetalhes());
    }

    private buscarTarefaPorTitulo(titulo: string): Tarefa | undefined {
        return this.tarefas.find(t => t.getTitulo().toLowerCase() === titulo.toLowerCase());
    }
}