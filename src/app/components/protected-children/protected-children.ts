import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-protected-children',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './protected-children.html',
  styleUrl: './protected-children.css',
})
export class ProtectedChildrenComponent {}
