import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav';
import { ToastContainerComponent } from './components/toast-container/toast-container';
import { OfflineBannerComponent } from './components/offline-banner/offline-banner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, BottomNavComponent, ToastContainerComponent, OfflineBannerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
