import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Sparkles, LayoutGrid, List, Trophy, Timer, Users, QrCode, Monitor, ArrowRight, X } from 'lucide-angular';
import { VersionService } from './core/services/version.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private versionService = inject(VersionService);
  protected readonly title = signal('Agenda co.labbs');
  readonly version = this.versionService.version;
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
}
