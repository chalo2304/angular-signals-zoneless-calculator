import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zoneless-calculator');
  protected readonly subtitle = signal('Hola mundo');

  method1() {
    console.log('Hola desde method1');
  }

  private method2() {}
}
