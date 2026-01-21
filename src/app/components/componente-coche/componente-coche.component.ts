import { Component } from '@angular/core';
import { ServicioCocheService } from 'src/app/services/servicio-coche.service';

/*export interface Coche {
    id: number;
    nombre: string;
    precio: number;
    imagen: string;
}*/
@Component({
  selector: 'app-componente-coche',
  templateUrl: './componente-coche.component.html',
  styleUrls: ['./componente-coche.component.css']
})


export class ComponenteCocheComponent {
  listaCoche: any[];
  nombre: string;
  precio: number;
  imagen: string;
  //cocheBuscar:any; /* LO DESCOMENTAMOS CUANDO QUERAMOS USAR LA OPCIÓN DE BUSCAR EN VEZ DE PASAR TODO EL OBJETO*/
  cocheSeleccionado: any;

  constructor (private servicioCoche: ServicioCocheService){ //hacemos una variable de tipo Coche
    this.listaCoche = [];
    this.nombre = "";
    this.precio=0;
    this.imagen = "";
   // this.cocheBuscar={}; /* LO DESCOMENTAMOS CUANDO QUERAMOS USAR LA OPCIÓN DE BUSCAR EN VEZ DE PASAR TODO EL OBJETO*/
    this.cocheSeleccionado={};
  }

  ngOnInit(){ //Un método q se lanza nada más lance el componente
    this.listaCoche = this.servicioCoche.getCoches(); //se podría hacer en el constructor
  }

  addCoche(){
    if(this.nombre.length>2 && this.precio>500 && this.imagen != ""){
      this.servicioCoche.addCoches(this.nombre, this.precio, this.imagen);
    }else{
      alert("El nombre tiene que ser mayor a 2 caracteres, precio mayor a 500 y una ur valida");
    }
  }
  
  deleteCoche(id: number){
    //const idCoche=Number(this.id);  //viene del form como un string
    this.servicioCoche.deleteCoche(id);
    this.listaCoche = this.servicioCoche.getCoches();

  }

  obtenerCocheSeleccionado(coche: any){
    this.cocheSeleccionado={id: coche.id, nombre: coche.nombre, precio: coche.precio, imagen: coche.imagen};
  }
/*
  obtenerCoche(id:number){ //obtiene el coche por id para ponerlo en el input de modificar. Llama al metodo de service
    this.cocheBuscar=this.servicioCoche.obtenerCoche(id);
  }*/ /* LO DESCOMENTAMOS CUANDO QUERAMOS USAR LA OPCIÓN DE BUSCAR EN VEZ DE PASAR TODO EL OBJETO*/
  updateCoche(id:number){
    this.servicioCoche.updateCoche(id, this.cocheSeleccionado.nombre, this.cocheSeleccionado.precio, this.cocheSeleccionado.imagen);
    this.listaCoche=this.servicioCoche.getCoches();
  }
}
