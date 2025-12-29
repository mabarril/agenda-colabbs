import { TestBed } from '@angular/core/testing';
import { EventoValidator } from './evento-validator.service';
import { Evento } from '../models/evento.model';

describe('EventoValidator', () => {
    let service: EventoValidator;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(EventoValidator);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('isPeriodoValido', () => {
        it('should return true if end date is after start date', () => {
            const evento: Partial<Evento> = {
                dataInicioEvento: new Date('2023-10-27T10:00:00'),
                dataFimEvento: new Date('2023-10-27T12:00:00')
            };
            expect(service.isPeriodoValido(evento as Evento)).toBe(true);
        });

        it('should return false if end date is before start date', () => {
            const evento: Partial<Evento> = {
                dataInicioEvento: new Date('2023-10-27T12:00:00'),
                dataFimEvento: new Date('2023-10-27T10:00:00')
            };
            expect(service.isPeriodoValido(evento as Evento)).toBe(false);
        });

        it('should return false if dates are the same', () => {
            const date = new Date('2023-10-27T10:00:00');
            const evento: Partial<Evento> = {
                dataInicioEvento: date,
                dataFimEvento: date
            };
            expect(service.isPeriodoValido(evento as Evento)).toBe(false);
        });
    });

    describe('isCapacidadeValida', () => {
        it('should return true if capacity is greater than 0', () => {
            const evento: Partial<Evento> = { quantidadeMaximaParticipantesEvento: 1 };
            expect(service.isCapacidadeValida(evento as Evento)).toBe(true);
        });

        it('should return false if capacity is 0', () => {
            const evento: Partial<Evento> = { quantidadeMaximaParticipantesEvento: 0 };
            expect(service.isCapacidadeValida(evento as Evento)).toBe(false);
        });

        it('should return false if capacity is negative', () => {
            const evento: Partial<Evento> = { quantidadeMaximaParticipantesEvento: -1 };
            expect(service.isCapacidadeValida(evento as Evento)).toBe(false);
        });
    });

    describe('podeEditar', () => {
        it('should return true if user ID matches creator ID', () => {
            const evento: Partial<Evento> = { criadorId: 'user123' };
            expect(service.podeEditar(evento as Evento, 'user123')).toBe(true);
        });

        it('should return false if user ID does not match creator ID', () => {
            const evento: Partial<Evento> = { criadorId: 'user123' };
            expect(service.podeEditar(evento as Evento, 'otherUser')).toBe(false);
        });
    });
});
