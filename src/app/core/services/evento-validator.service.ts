import { Injectable } from '@angular/core';
import { Evento } from '../models/evento.model';

/**
 * Serviço responsável por validar as regras de negócio de um Evento.
 * Segue o Princípio de Responsabilidade Única (SRP).
 */
@Injectable({
    providedIn: 'root'
})
export class EventoValidator {

    /**
     * Verifica se o período do evento é cronologicamente válido.
     * @param evento Objeto do tipo Evento a ser validado.
     * @returns Verdadeiro se a data de fim for posterior à data de início.
     */
    isPeriodoValido(evento: Evento): boolean {
        return evento.dataFimEvento > evento.dataInicioEvento;
    }

    /**
     * Verifica se a quantidade máxima de participantes é superior a zero.
     * @param evento Objeto do tipo Evento a ser validado.
     * @returns Verdadeiro se a capacidade for um número positivo.
     */
    isCapacidadeValida(evento: Evento): boolean {
        return evento.quantidadeMaximaParticipantesEvento > 0;
    }

    /**
     * Verifica se o horário do evento é "hora cheia" (minutos = 0).
     */
    isHoraCheia(data: Date): boolean {
        return data.getMinutes() === 0;
    }

    /**
     * Verifica se o horário está dentro do intervalo comercial (08:00 às 18:00).
     */
    isHorarioComercial(data: Date): boolean {
        const hora = data.getHours();
        return hora >= 8 && hora <= 18;
    }

    /**
     * Verifica se a data está dentro do limite de 2 meses a partir de hoje.
     */
    isDentroDoLimiteMeses(data: Date, meses: number = 2): boolean {
        const hoje = new Date();
        const limite = new Date();
        limite.setMonth(hoje.getMonth() + meses);
        return data <= limite;
    }

    /**
     * Valida se o usuário solicitante possui permissão para editar o evento.
     * Regra de negócio: Apenas o criador original pode realizar alterações.
     * @param evento Objeto do tipo Evento alvo da edição.
     * @param usuarioId Identificador do usuário que está tentando realizar a ação.
     * @returns Verdadeiro se o usuário for o criador do evento.
     */
    podeEditar(evento: Evento, usuarioId: string): boolean {
        return evento.criadorId === usuarioId;
    }
}
