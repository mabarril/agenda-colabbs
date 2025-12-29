import { TestBed } from '@angular/core/testing';
import { EventoDashboardService } from './evento-dashboard.service';
import { Evento } from '../../../core/models/evento.model';

describe('EventoDashboardService', () => {
    let service: EventoDashboardService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(EventoDashboardService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('getTaxaOcupacaoMedia', () => {
        it('should return 0 when the event list is empty', () => {
            expect(service.getTaxaOcupacaoMedia([])).toBe(0);
        });

        it('should return the correct average capacity', () => {
            const eventos: Partial<Evento>[] = [
                { quantidadeMaximaParticipantesEvento: 100 },
                { quantidadeMaximaParticipantesEvento: 200 },
                { quantidadeMaximaParticipantesEvento: 300 }
            ];
            expect(service.getTaxaOcupacaoMedia(eventos as Evento[])).toBe(200);
        });

        it('should return the capacity of a single event', () => {
            const eventos: Partial<Evento>[] = [
                { quantidadeMaximaParticipantesEvento: 50 }
            ];
            expect(service.getTaxaOcupacaoMedia(eventos as Evento[])).toBe(50);
        });
    });

    describe('agruparPorModalidade', () => {
        it('should return an empty map when the event list is empty', () => {
            const result = service.agruparPorModalidade([]);
            expect(result.size).toBe(0);
        });

        it('should correctly group events by modality', () => {
            const eventos: Partial<Evento>[] = [
                { codigoTipoModalidadeEvento: 1 },
                { codigoTipoModalidadeEvento: 1 },
                { codigoTipoModalidadeEvento: 2 },
                { codigoTipoModalidadeEvento: 3 },
                { codigoTipoModalidadeEvento: 2 },
                { codigoTipoModalidadeEvento: 1 }
            ];

            const result = service.agruparPorModalidade(eventos as Evento[]);

            expect(result.get(1)).toBe(3);
            expect(result.get(2)).toBe(2);
            expect(result.get(3)).toBe(1);
            expect(result.size).toBe(3);
        });
    });
});
