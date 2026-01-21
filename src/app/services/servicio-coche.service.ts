import { Injectable } from '@angular/core';
import { findIndex } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServicioCocheService {
  //sería el "modelo", contiene la información / hace fetch a los datos y retorna los datos al componente

  listaCoches: any[] = [];

  constructor() { 
    this.listaCoches = [
      {id: 1, nombre: "Jaguar", precio: 80000, imagen: "assets/img/jaguar.jpg"},
      {id: 2, nombre: "Volkswagen", precio: 30000, imagen: "assets/img/volkswagen.jpg"},
      {id: 3, nombre: "BMW", precio: 50000, imagen: "assets/img/bmw.jpg"},
      {id: 4, nombre: "Seat", precio: 20000, imagen: "assets/img/seat.jpg"},
      {id: 5, nombre: "Kia", precio: 27000, imagen: "assets/img/kia.jpg"},
      {id: 6, nombre: "Audi", precio: 55000, imagen: "assets/img/audi.jpg"},
      {id: 7, nombre: "Mercedes", precio: 75000, imagen: "assets/img/mercedes.jpg"},
      {id: 8, nombre: "Ford", precio: 25000, imagen: "assets/img/ford.jpg"},
      {id: 9, nombre: "Toyota", precio: 28000, imagen: "assets/img/toyota.jpg"},
      {id: 10, nombre: "Honda", precio: 26000,imagen: "assets/img/honda.jpg"},
      {id: 11, nombre: "Nissan", precio: 24000, imagen:"assets/img/nissan.jpg"},
      {id: 12, nombre: "Chevrolet", precio: 31000, imagen: "assets/img/chevrolet.jpg"},
      {id: 13, nombre: "Hyundai", precio: 23000, imagen: "assets/img/hyundai.jpg"},
      {id: 14, nombre: "Mazda", precio: 29000, imagen: "assets/img/mazda.jpg"},
      {id: 15, nombre: "Volvo", precio: 60000, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTff0rR7cVOatTgSWepsxqi3yVIjjG4lm4Bpw&s"} //por url para probar
    ];
  }

  getCoches(){
    return this.listaCoches;
  }

  addCoches(name: string, precio: number, imagen:string){
    const nuevoCoche={id: this.listaCoches.length+1, nombre: name, precio: precio, imagen: imagen};
    this.listaCoches.push(nuevoCoche);
  }

  deleteCoche(id:number){
   // const index=this.listaCoches.indexOf(id);
   // this.listaCoches.splice(id-1, 1);

    this.listaCoches = this.listaCoches.filter(coche => coche.id !== id);

  }

  //MÉTODO PARA BUSCAR EL COCHE EN VEZ DE PASAR TODO EL OBJETO EN EL *NGFOR. COMENTADO TODO EL PROCESO ANTERIOR
  obtenerCoche(id:number){ //obtiene el coche por id para ponerlo en el input de modificar
    return this.listaCoches.find(coche=>coche.id ==id); //me filtra y me devuelve el coche que le coincida el id. Find devuelve objeto directamente
  }

  updateCoche(id:number, nombre:string, precio:number, img:string){
    const index=this.listaCoches.findIndex(coche => coche.id == id);
    this.listaCoches[index]={id: id, nombre: nombre, precio: precio, imagen: img};
  }

}
