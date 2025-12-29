import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EventoService } from '../../../../core/services/evento.service';
import { EventoValidator } from '../../../../core/services/evento-validator.service';
import { Evento } from '../../../../core/models/evento.model';

@Component({
    selector: 'app-evento-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './evento-form.component.html',
    styleUrls: ['./evento-form.component.css']
})
export class EventoFormComponent implements OnInit {
    private fb = inject(FormBuilder);
    private eventoService = inject(EventoService);
    private validator = inject(EventoValidator);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    eventoForm!: FormGroup;
    isEditMode = false;
    eventoId?: number;
    horasDisponiveis = Array.from({ length: 11 }, (_, i) => i + 8); // 8 to 18

    ngOnInit(): void {
        this.initForm();
        this.checkEditMode();
    }

    private initForm(): void {
        this.eventoForm = this.fb.group({
            nomeEvento: ['', [Validators.required, Validators.minLength(3)]],
            dataInicioDate: ['', [Validators.required]],
            horaInicio: [8, [Validators.required]],
            dataFimDate: ['', [Validators.required]],
            horaFim: [9, [Validators.required]],
            quantidadeMaximaParticipantesEvento: [0, [Validators.required, Validators.min(1)]],
            codigoTipoModalidadeEvento: [1, [Validators.required]],
            codigoTipoEstadoEvento: [1, [Validators.required]],
            codigoTipoEvento: [1, [Validators.required]],
            codigoUnidadeOrganizacionalEvento: [101, [Validators.required]],
            criadorId: ['admin', [Validators.required]],
            isDiaTodoEvento: [false]
        }, { validators: this.periodoValidator });

        this.eventoForm.get('isDiaTodoEvento')?.valueChanges.subscribe(isDiaTodo => {
            if (isDiaTodo) {
                this.setDiaTodoTimes();
            }
        });
    }

    private setDiaTodoTimes(): void {
        this.eventoForm.patchValue({
            horaInicio: 8,
            horaFim: 18
        });
    }

    private checkEditMode(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.eventoId = +id;
            const evento = this.eventoService.getEventoById(this.eventoId);
            if (evento) {
                const dataInicio = new Date(evento.dataInicioEvento);
                const dataFim = new Date(evento.dataFimEvento);

                this.eventoForm.patchValue({
                    ...evento,
                    dataInicioDate: dataInicio.toISOString().split('T')[0],
                    horaInicio: dataInicio.getHours(),
                    dataFimDate: dataFim.toISOString().split('T')[0],
                    horaFim: dataFim.getHours()
                });
            }
        }
    }

    private periodoValidator = (group: FormGroup): any => {
        const dateInicio = group.get('dataInicioDate')?.value;
        const horaInicio = group.get('horaInicio')?.value;
        const dateFim = group.get('dataFimDate')?.value;
        const horaFim = group.get('horaFim')?.value;

        if (!dateInicio || !dateFim) return null;

        const inicio = new Date(dateInicio);
        inicio.setHours(horaInicio, 0, 0, 0);

        const fim = new Date(dateFim);
        fim.setHours(horaFim, 0, 0, 0);

        const errors: any = {};

        if (fim <= inicio) {
            errors.periodoInvalido = true;
        }

        if (!this.validator.isDentroDoLimiteMeses(inicio)) {
            errors.limiteDoisMeses = true;
        }

        return Object.keys(errors).length > 0 ? errors : null;
    };

    onSubmit(): void {
        if (this.eventoForm.valid) {
            const formValue = this.eventoForm.value;

            const dataInicio = new Date(formValue.dataInicioDate);
            dataInicio.setHours(formValue.horaInicio, 0, 0, 0);

            const dataFim = new Date(formValue.dataFimDate);
            dataFim.setHours(formValue.horaFim, 0, 0, 0);

            const evento: Evento = {
                ...formValue,
                dataInicioEvento: dataInicio,
                dataFimEvento: dataFim
            };

            if (this.isEditMode && this.eventoId) {
                this.eventoService.updateEvento(this.eventoId, evento);
            } else {
                this.eventoService.addEvento(evento);
            }

            this.router.navigate(['/eventos']);
        }
    }
}
