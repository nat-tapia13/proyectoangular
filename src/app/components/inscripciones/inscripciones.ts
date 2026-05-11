import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Inscripcion } from '../../services/inscripcion';
import { InscripcionModel } from '../../models/inscripcion-model';
import { FormsModule } from '@angular/forms';

declare var $: any;
@Component({
  selector: 'app-inscripciones',
  imports: [FormsModule, CommonModule],
  templateUrl: './inscripciones.html',
  styleUrl: './inscripciones.css',
})
export class Inscripciones implements OnInit {

  listaInscripciones: any[] = [];
  mostrarTabla: boolean = true; // El interruptor para resetear el HTML

  ngOnInit(): void {
    this.listaInscripciones = this.inscripcionService.obtenerInscripcion();
    this.iniciarDataTable();
  }

  iniciarDataTable() {
    // Guardamos el ID en una constante para no escribirlo tantas veces
    const id = '#tablaInscripciones';
    // destruye si ya existe
    if ($.fn.DataTable.isDataTable('#tablaInscripciones')) {
      $('#tablaInscripciones').DataTable().destroy();
    }
    // crea nuevamente
    setTimeout(() => {
      $('#tablaInscripciones').DataTable({
        pagingType: 'simple',
        pageLength: 5,
        searching: true,
        ordering: true,
        language: {

          search: 'Buscar:',
          lengthMenu: 'Mostrar _MENU_ registros',
          info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
          paginate: {

            previous: 'Anterior',
            next: 'Siguiente'
          }
        }
      });

    }, 10);

  }

  // Método para inscribirse algun curso//
  registrar() {
    this.inscripcionService.agregarInscripcion(this.inscripcion);
    // ACTUALIZAR TABLA
    this.listaInscripciones =
      this.inscripcionService.obtenerInscripcion();

    let categoriaAlumno = Number(this.inscripcion.categoriaAlumno);
    // Incrementar el contador según la categoría del alumno//
    if (categoriaAlumno === 1) {
      this.estudiante++;
    } else
      if (categoriaAlumno === 2) {
        this.egresado++;
      }
      else {
        this.particular++;
      }
    // Calcular el total general//
    this.totalGeneral += this.inscripcion.total;

    // LIMPIAR FORMULARIO
    this.inscripcion = {
      dni: '',
      curso: '',
      precio: 0,
      categoriaAlumno: 0,
      total: 0,
      fechaInscripcion: this.obtenerFechaActual(),
      email: '',
    };

    setTimeout(() => {
      this.iniciarDataTable();
    }, 50);
  }


  estudiante: number = 0;
  egresado: number = 0;
  particular: number = 0;
  totalGeneral: number = 0;

  inscripcion: InscripcionModel = {
    dni: '',
    precio: 0,
    categoriaAlumno: 0,
    fechaInscripcion: this.obtenerFechaActual(),
    email: '',
    curso: '',
    total: 0
  };


  //Método para Calcular el total a pagar según la categoría del alumno//
  calcularTotal() {
    let categoriaAlumno = Number(this.inscripcion.categoriaAlumno);
    let precio = Number(this.inscripcion.precio);

    if (categoriaAlumno === 1) {
      this.inscripcion.total = precio * 0.65; //35% de descuento
    }
    else if (categoriaAlumno === 2) {
      this.inscripcion.total = precio * 0.5; //50% de descuento
    }
    else {
      this.inscripcion.total = precio; //Sin descuento
    }

  }
  //Metodo para validar dni en formulario//
  soloNumeros(event: any) {
    const pattern = /[0-9]/; // Nuestra "regla"
    const inputChar = String.fromCharCode(event.charCode);

    // Si la tecla presionada NO coincide con el patrón, bloqueamos el evento
    if (!pattern.test(inputChar)) {
      event.preventDefault();
    }
  }
  obtenerFechaActual(): string {
    const fecha = new Date();
    const year = fecha.getFullYear();
    // El mes empieza en 0, por eso sumamos 1. El padStart asegura que siempre tenga 2 dígitos (05 en vez de 5).
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`; // Devuelve exactamente "2026-05-10"
  }
  constructor(public inscripcionService: Inscripcion) { }
}

