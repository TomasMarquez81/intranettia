import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu-public',
  imports: [RouterModule, MatButtonModule],
  templateUrl: './menu-public.html',
  styleUrl: './menu-public.css',
})
export class MenuPublic {}
