import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class TarjetaComponent {
  @Input() nombre: string = '';
  @Input() edad: number = 0;
  likes: number = 0;

  darLike() {
    this.likes++;
  }
}