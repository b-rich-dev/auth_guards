
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { form, validateStandardSchema, FormField } from '@angular/forms/signals';
import { Mockservice } from '../../services/mockservice';
import { LoginModel, loginModelSchema } from '../signup/signup';

@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private router = inject(Router);
  private db = inject(Mockservice);

  public readonly submittedData: WritableSignal<LoginModel> = signal<LoginModel>({ email: '', password: '' });
  public readonly loginFailed = signal(false);
  private readonly loginModel: WritableSignal<LoginModel> = signal<LoginModel>({ email: '', password: '' });

  public readonly loginForm = form(this.loginModel,
    (schemaPath) => validateStandardSchema(schemaPath, loginModelSchema));

  public onSubmit(event: Event): void {
    event.preventDefault();
    this.submittedData.set(this.loginModel());

    if (this.db.login(this.loginModel())) {
      this.loginFailed.set(false);
      this.router.navigate(['/user']);
      return;
    }

    this.loginFailed.set(true);
    this.router.navigate(['/redirected']);
  }
}
