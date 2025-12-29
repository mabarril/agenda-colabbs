import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventoFormComponent } from './evento-form.component';
import { EventoService } from '../../../../core/services/evento.service';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

describe('EventoFormComponent', () => {
    let component: EventoFormComponent;
    let fixture: ComponentFixture<EventoFormComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [EventoFormComponent, ReactiveFormsModule],
            providers: [
                EventoService,
                provideRouter([])
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(EventoFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize with invalid form', () => {
        expect(component.eventoForm.invalid).toBe(true);
    });

    it('should validate capacity is positive', () => {
        const ctrl = component.eventoForm.get('quantidadeMaximaParticipantesEvento');
        ctrl?.setValue(0);
        expect(ctrl?.invalid).toBe(true);
        ctrl?.setValue(10);
        expect(ctrl?.valid).toBe(true);
    });
});
