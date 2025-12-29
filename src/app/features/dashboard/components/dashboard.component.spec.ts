import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { EventoDashboardService } from '../services/evento-dashboard.service';
import { provideRouter } from '@angular/router';

describe('DashboardComponent', () => {
    let component: DashboardComponent;
    let fixture: ComponentFixture<DashboardComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [DashboardComponent],
            providers: [
                EventoDashboardService,
                provideRouter([])
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(DashboardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize metrics with mock data', () => {
        expect(component.eventos().length).toBeGreaterThan(0);
        expect(component.taxaOcupacaoMedia()).toBeGreaterThan(0);
        expect(component.distribuicaoModalidade().size).toBeGreaterThan(0);
    });

    it('should render the dashboard title', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        expect(compiled.querySelector('h1')?.textContent).toContain('Dashboard de Eventos');
    });

    it('should return correct modality name', () => {
        expect(component.getModalidadeNome(1)).toBe('Presencial');
        expect(component.getModalidadeNome(2)).toBe('Online');
        expect(component.getModalidadeNome(3)).toBe('Híbrido');
        expect(component.getModalidadeNome(99)).toBe('Desconhecido');
    });
});
