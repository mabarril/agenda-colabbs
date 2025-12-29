import { Injectable, signal, computed } from '@angular/core';
import { Evento } from '../models/evento.model';

@Injectable({
    providedIn: 'root'
})
export class EventoService {
    /** Estado reativo da lista de eventos */
    private eventosSignal = signal<Evento[]>([]);

    /** Signal público para leitura (readonly) */
    readonly eventos = this.eventosSignal.asReadonly();

    /** Total de eventos cadastrados */
    readonly totalEventos = computed(() => this.eventosSignal().length);

    constructor() {
        // Inicialização com dados mockados para o protótipo
        this.carregarDadosIniciais();
    }

    /**
     * Adiciona um novo evento ao estado.
     * @param evento Novo objeto Evento.
     */
    addEvento(evento: Evento): void {
        this.eventosSignal.update(eventos => [...eventos, { ...evento, numeroEvento: Date.now() }]);
    }

    /**
     * Atualiza um evento existente.
     * @param numeroEvento Identificador do evento.
     * @param dados Atributos a serem atualizados.
     */
    updateEvento(numeroEvento: number, dados: Partial<Evento>): void {
        this.eventosSignal.update(eventos =>
            eventos.map(e => e.numeroEvento === numeroEvento ? { ...e, ...dados } : e)
        );
    }

    /**
     * Remove um evento da lista.
     * @param numeroEvento Identificador do evento.
     */
    deleteEvento(numeroEvento: number): void {
        this.eventosSignal.update(eventos => eventos.filter(e => e.numeroEvento !== numeroEvento));
    }

    /**
     * Retorna um evento específico pelo seu número.
     */
    getEventoById(numeroEvento: number): Evento | undefined {
        return this.eventosSignal().find(e => e.numeroEvento === numeroEvento);
    }

    private carregarDadosIniciais(): void {
        const iniciais: Evento[] = [
            {
                numeroEvento: 1,
                nomeEvento: 'Workshop Angular 19',
                dataInicioEvento: new Date(),
                dataFimEvento: new Date(),
                quantidadeMaximaParticipantesEvento: 50,
                codigoTipoModalidadeEvento: 1, // Presencial
                codigoTipoEstadoEvento: 1,
                codigoTipoEvento: 1,
                codigoUnidadeOrganizacionalEvento: 101,
                criadorId: 'admin'
            },
            {
                numeroEvento: 2,
                nomeEvento: 'Webinar de Arquitetura',
                dataInicioEvento: new Date(),
                dataFimEvento: new Date(),
                quantidadeMaximaParticipantesEvento: 200,
                codigoTipoModalidadeEvento: 2, // Online
                codigoTipoEstadoEvento: 1,
                codigoTipoEvento: 2,
                codigoUnidadeOrganizacionalEvento: 102,
                criadorId: 'admin'
            }
        ];
        this.eventosSignal.set(iniciais);
    }
}
