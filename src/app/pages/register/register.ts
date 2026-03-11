import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  readonly displayName = signal('');
  readonly email = signal('');
  readonly password = signal('');
  readonly submitting = signal(false);
  readonly error = signal('');

  onSubmit(): void {
    this.error.set('');
    this.submitting.set(true);

    this.auth
      .register({
        email: this.email(),
        displayName: this.displayName(),
        password: this.password(),
      })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.toast.success('Account created! Welcome 🎉');
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
          this.router.navigateByUrl(returnUrl ?? '/me');
        },
        error: (err) => {
          this.submitting.set(false);
          this.error.set(err.error?.error ?? 'Registration failed. Please try again.');
        },
      });
  }
}
