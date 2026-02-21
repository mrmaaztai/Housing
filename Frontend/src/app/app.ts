import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './nav-bar/nav-bar';
import { PropertyCardComponent } from './property/property-card/property-card.component';
import { PropertyList } from './property/property-list/property-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PropertyCardComponent, PropertyList, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-home');
}
