import { Component } from '@angular/core';
import { ServicioCocheService } from 'src/app/services/servicio-coche.service';



@Component({
  selector: 'app-componente-coche',
  templateUrl: './componente-coche.component.html',
  styleUrls: ['./componente-coche.component.css']
})
export class ComponenteCocheComponent {
  listaCoche: any[] = [];
  
  constructor (private servicioCoche: ServicioCocheService){ //hacemos una variable de tipo Coche

  }

  ngOnInit(){ //Un método q se lanza nada más ance el componente
    this.listaCoche = this.servicioCoche.getCoches(); //se podría hacer en el constructor
  }
  
}
