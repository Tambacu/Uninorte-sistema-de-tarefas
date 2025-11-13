import * as readlineSync from 'readline-sync';
import { GerenciadorTarefas } from './GerenciadorTarefas';
import { StatusTarefa } from './StatusTarefa';
import { TipoTarefa } from './TipoTarefa';
import { TarefaPessoal } from './TarefaPessoal';
import { TarefaTrabalho } from './TarefaTrabalho';
import { TarefaEstudo } from './TarefaEstudo';

const gerenciador = new GerenciadorTarefas();

function exibirMenu() {
    let executando = true;

    while (executando) {
        console.log("\n====== SISTEMA DE TAREFAS (POO) ======");
        console.log("1. Cadastrar nova tarefa");
        console.log("2. Listar tarefas por Status");
        console.log("3. Listar tarefas por Tipo");
        console.log("4. Listar todas as tarefas");
        console.log("5. Marcar tarefa como Concluída");
        console.log("0. Sair");

        const opcao = readlineSync.question("Escolha uma opcao: ");

        switch (opcao) {
            case '1':
                cadastrarTarefa();
                break;
            case '2':
                listarPorStatus();
                break;
            case '3':
                listarPorTipo();
                break;
            case '4':
                gerenciador.listarTodas();
                break;
            case '5':
                marcarConcluida();
                break;
            case '0':
                executando = false;
                console.log("Saindo do sistema...");
                break;
            default:
                console.log("Opção inválida. Tente novamente.");
        }
    }
}

function cadastrarTarefa() {
    console.log("\n--- Cadastro de Tarefa ---");
    const titulo = readlineSync.question("Titulo: ");
    const descricao = readlineSync.question("Descricao: ");
    const dataStr = readlineSync.question("Data Vencimento (AAAA-MM-DD): ");
    const dataVencimento = new Date(dataStr + "T00:00:00");

    const tipos = [TipoTarefa.PESSOAL, TipoTarefa.TRABALHO, TipoTarefa.ESTUDO];
    const indexTipo = readlineSync.keyInSelect(tipos, "Qual o tipo da tarefa?"); // 

    if (indexTipo === -1) {
        console.log("Cadastro cancelado.");
        return;
    }

    const tipo = tipos[indexTipo];

    let novaTarefa;
    switch (tipo) {
        case TipoTarefa.PESSOAL:
            novaTarefa = new TarefaPessoal(titulo, descricao, dataVencimento);
            break;
        case TipoTarefa.TRABALHO:
            novaTarefa = new TarefaTrabalho(titulo, descricao, dataVencimento);
            break;
        case TipoTarefa.ESTUDO:
            novaTarefa = new TarefaEstudo(titulo, descricao, dataVencimento);
            break;
        default:
            console.log("Tipo inválido.");
            return;
    }

    gerenciador.adicionarTarefa(novaTarefa); // 
}

function listarPorStatus() {
    const status = [StatusTarefa.PENDENTE, StatusTarefa.EM_ANDAMENTO, StatusTarefa.CONCLUIDA];
    const indexStatus = readlineSync.keyInSelect(status, "Qual status deseja listar?");

    if (indexStatus !== -1) {
        gerenciador.listarPorStatus(status[indexStatus]);
    }
}

function listarPorTipo() {
    const tipos = [TipoTarefa.PESSOAL, TipoTarefa.TRABALHO, TipoTarefa.ESTUDO];
    const indexTipo = readlineSync.keyInSelect(tipos, "Qual tipo deseja listar?");

    if (indexTipo !== -1) {
        gerenciador.listarPorTipo(tipos[indexTipo]);
    }
}

function marcarConcluida() {
    const titulo = readlineSync.question("\nDigite o titulo da tarefa a ser concluida: ");
    gerenciador.marcarTarefaConcluida(titulo);
}

// ts-node src/index.ts
exibirMenu();