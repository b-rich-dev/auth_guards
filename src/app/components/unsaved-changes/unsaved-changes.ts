import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CanComponentDeactivate } from '../../guards/auth.guard';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-unsaved-changes',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './unsaved-changes.html',
  styleUrl: './unsaved-changes.css',
})
export class UnsavedChangesComponent implements CanComponentDeactivate {
  public readonly formData: WritableSignal<{ name: string; email: string }> = signal({
    name: '',
    email: '',
  });

  public readonly hasChanges: WritableSignal<boolean> = signal(false);
  private readonly originalData = { name: '', email: '' };

  public onInputChange(): void {
    const hasChanged =
      this.formData().name !== this.originalData.name ||
      this.formData().email !== this.originalData.email;
    this.hasChanges.set(hasChanged);
  }

  public onSave(): void {
    this.originalData.name = this.formData().name;
    this.originalData.email = this.formData().email;
    this.hasChanges.set(false);
    alert('Daten gespeichert!');
  }

  public canDeactivate(): boolean | Observable<boolean> {
    if (this.hasChanges()) {
      return confirm(
        'Du hast ungespeicherte Änderungen. Möchtest du wirklich diese Seite verlassen?'
      );
    }
    return true;
  }
}
