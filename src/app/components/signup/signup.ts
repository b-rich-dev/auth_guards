
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { Router } from '@angular/router';
import { form, validateStandardSchema, FormField } from '@angular/forms/signals';
import { z } from 'zod';
import { Mockservice } from '../../services/mockservice';

export type LoginModel = z.infer<typeof loginModelSchema>;
export const loginModelSchema = z.object({
  email: z.email(),
  password: z.string().min(8, 'Password muss länger als 8 zeichen lang sein.'),
});

@Component({
  selector: 'app-signup',
  imports: [FormField],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private router = inject(Router);
  private db = inject(Mockservice);

  public readonly submittedData: WritableSignal<LoginModel> = signal<LoginModel>({ email: '', password: '' });
  private readonly loginModel: WritableSignal<LoginModel> = signal<LoginModel>({ email: '', password: '' });

  public readonly loginForm = form(this.loginModel,
    (schemaPath) => validateStandardSchema(schemaPath, loginModelSchema));

  public onSubmit(event: Event): void {
    event.preventDefault();
    this.submittedData.set(this.loginModel());
    this.db.signUp(this.loginModel());
    this.router.navigate(['/login']);
  }
}
