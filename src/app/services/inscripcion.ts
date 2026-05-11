import { Injectable } from '@angular/core';
import { InscripcionModel } from '../models/inscripcion-model';

@Injectable({
  providedIn: 'root',
})
export class Inscripcion {
  inscripciones:InscripcionModel[] = [];

  agregarInscripcion(inscripcion: InscripcionModel) {
    this.inscripciones.push(inscripcion);
  }

  obtenerInscripcion(){
    return this.inscripciones;
  }

  constructor() {}
}