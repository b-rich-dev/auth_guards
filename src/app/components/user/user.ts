import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {}
