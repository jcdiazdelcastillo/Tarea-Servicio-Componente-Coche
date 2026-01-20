import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicioCocheService {
  //sería el "modelo", contiene la información / hace fetch a los datos y retorna los datos al componente

  listaCoches: any[] = [];

  constructor() { 
    this.listaCoches = [
      {id: 1, nombre: "Jaguar", precio: 80000},
      {id: 2, nombre: "Volkswagen", precio: 30000},
      {id:3, nombre:"BMW", precio: 50000},
      {id:4, nombre: "Seat", precio: 20000},
      {id:5, nombre:"Kia", precio: 27000}
    ];
  }

  getCoches(){
    return this.listaCoches;
  }

}
