import { StatusTarefa } from "./StatusTarefa";
import { TipoTarefa } from "./TipoTarefa";

export abstract class Tarefa {

    //  Encapsulamento
    protected titulo: string;
    protected descricao: string;
    protected dataVencimento: Date;
    protected status: StatusTarefa;
    protected tipo: TipoTarefa;

    constructor(titulo: string, descricao: string, dataVencimento: Date, tipo: TipoTarefa) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataVencimento = dataVencimento;
        this.status = StatusTarefa.PENDENTE;
        this.tipo = tipo;
    }

    //  Encapsulamento Getters
    public getTitulo(): string {
        return this.titulo;
    }

    public getStatus(): StatusTarefa {
        return this.status;
    }

    public getTipo(): TipoTarefa {
        return this.tipo;
    }

    public marcarConcluida(): void {
        this.status = StatusTarefa.CONCLUIDA;
        console.log(`Tarefa "${this.titulo}" marcada como concluída.`);
    }

    public marcarEmAndamento(): void {
        this.status = StatusTarefa.EM_ANDAMENTO;
        console.log(`Tarefa "${this.titulo}" marcada como em andamento.`);
    }

    //  Abstração e Polimorfismo
    public abstract exibirDetalhes(): void;
}