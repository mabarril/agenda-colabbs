import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventoDashboardService } from '../services/evento-dashboard.service';
import { EventoService } from '../../../core/services/evento.service';
import { LucideAngularModule, Sparkles, LayoutGrid, List, Trophy, Timer, Users, QrCode, Monitor, ArrowRight, X } from 'lucide-angular';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
    readonly Sparkles = Sparkles;
    readonly LayoutGrid = LayoutGrid;
    readonly List = List;
    readonly Trophy = Trophy;
    readonly Timer = Timer;
    readonly Users = Users;
    readonly QrCode = QrCode;
    readonly Monitor = Monitor;
    readonly ArrowRight = ArrowRight;
    readonly X = X;

    private dashboardService = inject(EventoDashboardService);
    private eventoService = inject(EventoService);

    /** Lista reativa de eventos vinda do serviço central */
    eventos = this.eventoService.eventos;

    /** Métricas calculadas dinamicamente com base no estado global */
    taxaOcupacaoMedia = computed(() =>
        this.dashboardService.getTaxaOcupacaoMedia(this.eventos())
    );

    distribuicaoModalidade = computed(() =>
        this.dashboardService.agruparPorModalidade(this.eventos())
    );

    /** Apenas para exibição no template */
    getModalidadeNome(codigo: number): string {
        switch (codigo) {
            case 1: return 'Presencial';
            case 2: return 'Online';
            case 3: return 'Híbrido';
            default: return 'Desconhecido';
        }
    }
}
