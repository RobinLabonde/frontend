import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-settings',
  imports: [FormsModule, RouterLink],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent implements OnInit {
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  // Profile fields
  readonly displayName = signal('');
  readonly avatarUrl = signal('');
  readonly savingProfile = signal(false);

  // Password fields
  readonly currentPassword = signal('');
  readonly newPassword = signal('');
  readonly savingPassword = signal(false);

  ngOnInit(): void {
    const user = this.auth.user();
    if (user) {
      this.displayName.set(user.displayName);
      this.avatarUrl.set(user.avatarUrl ?? '');
    }
  }

  onSaveProfile(): void {
    this.savingProfile.set(true);
    this.auth
      .updateProfile({
        displayName: this.displayName(),
        avatarUrl: this.avatarUrl() || null,
      })
      .subscribe({
        next: () => {
          this.savingProfile.set(false);
          this.toast.success('Profile updated!');
        },
        error: () => {
          this.savingProfile.set(false);
          this.toast.error('Failed to update profile.');
        },
      });
  }

  onChangePassword(): void {
    this.savingPassword.set(true);
    this.auth
      .changePassword({
        currentPassword: this.currentPassword(),
        newPassword: this.newPassword(),
      })
      .subscribe({
        next: () => {
          this.savingPassword.set(false);
          this.currentPassword.set('');
          this.newPassword.set('');
          this.toast.success('Password changed!');
        },
        error: (err) => {
          this.savingPassword.set(false);
          this.toast.error(err.error?.error ?? 'Failed to change password.');
        },
      });
  }

  onLogout(): void {
    this.auth.logout();
  }
}
