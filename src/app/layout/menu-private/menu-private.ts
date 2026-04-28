import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu-private',
  imports: [RouterModule, MatButtonModule],
  templateUrl: './menu-private.html',
  styleUrl: './menu-private.css',
})
export class MenuPrivate {}
