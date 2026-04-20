import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TarjetaComponent } from './tarjeta/tarjeta';

@Component({
  selector: 'app-root',
  imports: [TarjetaComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nombre: string = '';
  edad: number = 0;
}