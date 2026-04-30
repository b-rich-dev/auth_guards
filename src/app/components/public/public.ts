import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-public',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './public.html',
  styleUrl: './public.css',
})
export class Public {}
