import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventoListComponent } from './evento-list.component';
import { EventoService } from '../../../../core/services/evento.service';
import { provideRouter } from '@angular/router';

describe('EventoListComponent', () => {
    let component: EventoListComponent;
    let fixture: ComponentFixture<EventoListComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [EventoListComponent],
            providers: [
                EventoService,
                provideRouter([])
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(EventoListComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should render event rows', () => {
        const compiled = fixture.nativeElement as HTMLElement;
        const rows = compiled.querySelectorAll('tbody tr');
        // Considerer data initial data in EventoService
        expect(rows.length).toBeGreaterThan(0);
    });
});
