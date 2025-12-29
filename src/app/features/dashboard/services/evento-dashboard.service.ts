import { Injectable } from '@angular/core';
import { Evento } from '../../../core/models/evento.model';

/**
 * Serviço especializado no cálculo de indicadores e métricas para dashboards.
 * Isola a lógica analítica das operações CRUD para manter o SRP.
 */
@Injectable({
    providedIn: 'root'
})
export class EventoDashboardService {

    /**
     * Calcula a média de capacidade (quantidade máxima de participantes) de uma lista de eventos.
     * @param eventos Array de objetos Evento para análise.
     * @returns Valor numérico representando a capacidade média dos eventos.
     */
    getTaxaOcupacaoMedia(eventos: Evento[]): number {
        if (eventos.length === 0) return 0;
        const totalCapacidade = eventos.reduce((acc, e) => acc + e.quantidadeMaximaParticipantesEvento, 0);
        return totalCapacidade / eventos.length;
    }

    /**
     * Agrupa e contabiliza a distribuição de eventos por sua modalidade de realização.
     * @param eventos Array de objetos Evento para categorização.
     * @returns Um Map contendo o código da modalidade como chave e a contagem como valor.
     */
    agruparPorModalidade(eventos: Evento[]): Map<number, number> {
        const mapa = new Map<number, number>();
        eventos.forEach(e => {
            const count = mapa.get(e.codigoTipoModalidadeEvento) || 0;
            mapa.set(e.codigoTipoModalidadeEvento, count + 1);
        });
        return mapa;
    }
}
