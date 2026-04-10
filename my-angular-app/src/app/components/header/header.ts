import { Component } from '@angular/core';

// after version 19 onwards the components are  by default standalone
// previously all the components are module based in the version 14 standalone components are introduced
@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {}
