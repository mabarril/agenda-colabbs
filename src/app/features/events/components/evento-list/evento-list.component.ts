import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventoService } from '../../../../core/services/evento.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-evento-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './evento-list.component.html',
    styleUrls: ['./evento-list.component.css']
})
export class EventoListComponent {
    private eventoService = inject(EventoService);

    /** Lista reativa de eventos obtida do serviço */
    eventos = this.eventoService.eventos;

    excluirEvento(id: number | undefined): void {
        if (id && confirm('Tem certeza que deseja excluir este evento?')) {
            this.eventoService.deleteEvento(id);
        }
    }

    getModalidadeNome(codigo: number): string {
        switch (codigo) {
            case 1: return 'Presencial';
            case 2: return 'Online';
            case 3: return 'Híbrido';
            default: return 'Desconhecido';
        }
    }

    getEstadoNome(codigo: number): string {
        switch (codigo) {
            case 1: return 'Rascunho';
            case 2: return 'Publicado';
            case 3: return 'Encerrado';
            case 4: return 'Cancelado';
            default: return 'Desconhecido';
        }
    }
}
