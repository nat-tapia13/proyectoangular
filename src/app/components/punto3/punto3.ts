import { Component } from '@angular/core';

@Component({
  selector: 'app-punto3',
  imports: [],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {

  tablero = [
    { id: 1, nombre: 'yoga', img: 'https://cdn-icons-png.flaticon.com/512/3048/3048398.png', volteada: false, encontrada: false },
    { id: 2, nombre: 'yoga', img: 'https://cdn-icons-png.flaticon.com/512/3048/3048398.png', volteada: false, encontrada: false },
    { id: 3, nombre: 'code', img: 'https://cdn-icons-png.flaticon.com/512/6062/6062646.png', volteada: false, encontrada: false },
    { id: 4, nombre: 'code', img: 'https://cdn-icons-png.flaticon.com/512/6062/6062646.png', volteada: false, encontrada: false },
    { id: 5, nombre: 'musica', img: 'https://cdn-icons-png.flaticon.com/512/2829/2829075.png', volteada: false, encontrada: false },
    { id: 6, nombre: 'musica', img: 'https://cdn-icons-png.flaticon.com/512/2829/2829075.png', volteada: false, encontrada: false },
    { id: 7, nombre: 'deporte', img: 'https://cdn-icons-png.flaticon.com/512/3311/3311579.png', volteada: false, encontrada: false },
    { id: 8, nombre: 'deporte', img: 'https://cdn-icons-png.flaticon.com/512/3311/3311579.png', volteada: false, encontrada: false },
    { id: 9, nombre: 'teatro', img: 'https://cdn-icons-png.flaticon.com/512/4568/4568252.png', volteada: false, encontrada: false },
    { id: 10, nombre: 'teatro', img: 'https://cdn-icons-png.flaticon.com/512/4568/4568252.png', volteada: false, encontrada: false },
    { id: 11, nombre: 'arte', img: 'https://cdn-icons-png.flaticon.com/512/2779/2779775.png', volteada: false, encontrada: false },
    { id: 12, nombre: 'arte', img: 'https://cdn-icons-png.flaticon.com/512/2779/2779775.png', volteada: false, encontrada: false },
  ]

  tarjetas: any[] = [];
  juegoIniciado: boolean = false;

  // Variables para la lógica del juego
  primeraSeleccion: any = null;
  segundaSeleccion: any = null;
  bloqueado: boolean = false; // Para evitar clicks rápidos mientras se comparan
  intentos = 10;
  girar = false;// Controla si el botón INTENTAR fue presionado
  cartaGiradas = 0;// Contador para saber si ya giró 2

  // Variable para mostrar mensaje final
  mensajeFinal: string = '';
  tipoMensaje: 'victoria' | 'derrota' | '' = '';


  // MÉTODO INICIAR: Baraja y activa el juego//

  iniciarJuego() {
    this.tablero.forEach(t => { t.volteada = false; t.encontrada = false; });
    this.tarjetas = [...this.tablero].sort(() => Math.random() - 0.5);
    this.intentos = 10;
    this.juegoIniciado = true;
  }

  //MÉTODO PARA EL BOTÓN INTENTAR//

  inicioIntentar() {
    if (this.intentos > 0 && !this.bloqueado && !this.girar) {
      this.intentos--;
      this.girar = true;
      this.cartaGiradas = 0;
    } else {
      this.verificarEstado();
    }
  };

  // MÉTODO PARA GIRAR CARTAS AL HACER CLICK EN ELLAS//

  revelar(t: any): void {
    // Si el tablero está bloqueado, o la tarjeta ya está fija, o es la misma que ya tocamos... no hace nada.
    if (!this.girar || this.bloqueado || t.encontrada || t === this.primeraSeleccion) return;
    // Damos vuelta la tarjeta
    t.volteada = true;
    this.cartaGiradas++;

    if (!this.primeraSeleccion) {
      // Es la PRIMERA tarjeta que toca
      this.primeraSeleccion = t;
    } else {
      // Es la SEGUNDA tarjeta que toca
      this.segundaSeleccion = t;
      this.girar = false;// Se le acaba el permiso hasta que vuelva a dar click en Intentar
      this.verificarPareja();
    }
  }
  //MÉTODO PARA VERIFICAR SI LAS DOS TARJETAS SELECCIONADAS SON PAREJA O NO//

  verificarPareja(): void {
    this.bloqueado = true;

    if (this.primeraSeleccion.nombre === this.segundaSeleccion.nombre) {
      // --- CASO A: COINCIDENCIA ---
      this.primeraSeleccion.encontrada = true;
      this.segundaSeleccion.encontrada = true;

      // 1. Revisar si ganó
      if (this.tarjetas.every(t => t.encontrada)) {
        setTimeout(() => {
          this.mensajeFinal = "¡Victoria! Has descubierto todo el tablero.";
          this.tipoMensaje = "victoria";
          // Aquí no reseteamos inmediatamente para que el usuario vea su victoria
        }, 500);
      }

      // 2. Limpiar la mano para el siguiente turno (si es que le quedan intentos)
      this.limpiarTurno();

    } else {
      // --- CASO B: FALLO (NO COINCIDEN) ---
      setTimeout(() => {
        this.primeraSeleccion.volteada = false;
        this.segundaSeleccion.volteada = false;

        this.limpiarTurno();

        // 3. Revisar si perdió justo después de taparlas
        if (this.intentos === 0) {
          this.mensajeFinal = "Juego Terminado: Te has quedado sin intentos. ¡Vuelve a intentarlo!";
          this.tipoMensaje = "derrota";
        }
      }, 1000);
    }
  }

  //METODO PARA LIMPIAR EL TURNO//

  limpiarTurno(): void {
    this.primeraSeleccion = null;
    this.segundaSeleccion = null;
    this.bloqueado = false;
    this.girar = false; // El usuario debe presionar "Intentar" otra vez
    this.verificarEstado();
  }

  // METODO PARA VERIFICAR EL ESTADO DEL JUEGO//

  verificarEstado(): void {
    // Caso 1: Victoria (todas encontradas)
    if (this.tarjetas.length > 0 && this.tarjetas.every(t => t.encontrada)) {
      this.mensajeFinal = "¡Felicidades! Has descubierto todo el tablero.";
      this.tipoMensaje = 'victoria';
      this.bloqueado = true; // Bloquea clics extra
      return;
    }

    // Caso 2: Derrota (0 intentos y no ha ganado)
    if (this.intentos === 0 && !this.girar) {
      this.mensajeFinal = "Te quedaste sin intentos. ¡Vuelva a intentarlo nuevamente!";
      this.tipoMensaje = 'derrota';
      this.bloqueado = true;
    }
  }
  // MÉTODO REINICIAR: Limpia todo//

  resetearJuego(): void {
    this.tarjetas = [];
    this.juegoIniciado = true;
    // 4. Barajamos de nuevo el tablero
    this.tablero.forEach(t => { t.volteada = false; t.encontrada = false; });
    this.tarjetas = [...this.tablero].sort(() => Math.random() - 0.5);
    // 5. Restablecemos los intentos (puedes usar el cálculo dinámico aquí)
    this.intentos = 10;
    this.girar = false;
    this.bloqueado = false;
    this.tipoMensaje = '';
    this.mensajeFinal = '';
    this.primeraSeleccion = null;
    this.segundaSeleccion = null;
  }
}



