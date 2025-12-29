/**
 * Interface que representa a estrutura de um Evento no sistema co.labbs.
 * Segue as especificações técnicas de atributos obrigatórios e opcionais.
 */
export interface Evento {
    /** Identificador único do evento (Gerado pelo sistema) */
    numeroEvento?: number;
    /** Código representativo do estado atual (Rascunho, Confirmado, Cancelado, etc.) */
    codigoTipoEstadoEvento: number;
    /** Identificador da categoria/tipo do evento */
    codigoTipoEvento: number;
    /** Número referente à parceria vinculada, caso exista */
    numeroParceriaEvento?: number;
    /** Identificador da Unidade Organizacional responsável */
    codigoUnidadeOrganizacionalEvento: number;
    /** Nome descritivo do evento para exibição pública */
    nomeEvento: string;
    /** Data e Hora exata de início do evento */
    dataInicioEvento: Date;
    /** Data e Hora exata de término do evento */
    dataFimEvento: Date;
    /** Texto justificando ou detalhando o motivo da realização */
    textoMotivoRealizacaoEvento?: string;
    /** Identificador da modalidade (Presencial, Online, Híbrido) */
    codigoTipoModalidadeEvento: number;
    /** Limite máximo de participantes permitidos */
    quantidadeMaximaParticipantesEvento: number;
    /** Identificador do usuário que criou o registro (Utilizado para controle de permissão SRP) */
    criadorId: string;
    /** Indica se o evento ocupa o dia todo (08:00 às 18:00) */
    isDiaTodoEvento?: boolean;
}
