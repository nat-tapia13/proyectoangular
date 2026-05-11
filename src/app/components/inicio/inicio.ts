import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class InicioComponent {
 //evento: Evento = new Evento;


  eventos = [{ nombre: 'Crucero', descripcion: 'Iniciá tu viaje desde Buenos Aires combinando el confort de un crucero de lujo con paradas estratégicas para descubrir la riqueza histórica y cultural de la región.', img: 'images/crucero.jpg'},
  { nombre: 'Purmamarca', descripcion: 'Un espectáculo mineral único donde la naturaleza despliega su paleta de colores. El Cerro de los Siete Colores en Purmamarca te invita a contemplar capas milenarias de sedimentos en tonos rojizos, verdes y amarillos, creando un cuadro natural imponente bajo el cielo límpido del Norte Argentino.', img: 'images/cultura.jpg' },
  { nombre: 'Tanzania', descripcion: 'Sentir la brisa fresca de la montaña, escuchar el susurro del viento y contemplar el espectáculo visual de un atardecer desde la comodidad de tu carpa. Un momento mágico que recarga el alma y despierta el espíritu aventurero.', img: 'images/montaña.jpg' }
  ];

  // Usamos un Signal para que Angular gestione mejor los cambios
  indice =signal(0);
  constructor() { }

  anterior(): void {
    if (this.indice() > 0) {
      this.indice.update(v => v - 1);
    } else {
      this.indice.set(this.eventos.length - 1);
    }
  }

  ngOnInit(): void {
  }

   siguiente(): void {
    if(this.indice() < this.eventos.length - 1) {
      this.indice.update(v => v + 1);
    } else {
      this.indice.set(0);
    }
  }    
}



