import { TestBed } from '@angular/core/testing';
import { EventoService } from './evento.service';
import { Evento } from '../models/evento.model';

describe('EventoService', () => {
    let service: EventoService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(EventoService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should have initial data', () => {
        expect(service.eventos().length).toBeGreaterThan(0);
    });

    it('should add a new evento', () => {
        const initialCount = service.totalEventos();
        const newEvento: Evento = {
            numeroEvento: 0,
            nomeEvento: 'Novo Teste',
            dataInicioEvento: new Date(),
            dataFimEvento: new Date(),
            quantidadeMaximaParticipantesEvento: 10,
            codigoTipoModalidadeEvento: 1,
            codigoTipoEstadoEvento: 1,
            codigoTipoEvento: 1,
            codigoUnidadeOrganizacionalEvento: 1,
            criadorId: 'admin'
        };

        service.addEvento(newEvento);
        expect(service.totalEventos()).toBe(initialCount + 1);
    });

    it('should update an existing evento', () => {
        const eventos = service.eventos();
        const id = eventos[0].numeroEvento!;
        service.updateEvento(id, { nomeEvento: 'Nome Alterado' });

        const alterado = service.getEventoById(id);
        expect(alterado?.nomeEvento).toBe('Nome Alterado');
    });

    it('should delete an evento', () => {
        const eventos = service.eventos();
        const id = eventos[0].numeroEvento!;
        const initialCount = service.totalEventos();

        service.deleteEvento(id);
        expect(service.totalEventos()).toBe(initialCount - 1);
    });
});
