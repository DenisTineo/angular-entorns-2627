import { Injectable } from '@angular/core';
import { Producte } from '../interfaces/producte';
import { PRODUCTES } from '../data/productes';
import { NouProducte } from '../pages/nou-producte/nou-producte';

@Injectable({
  providedIn: 'root',
})
export class ProductesService {
  private productes: Producte[] = PRODUCTES;

  contructor(){
    console.log('SERVEI DE PRODUCTES CREAT');
  }

  getAll(): Producte[]{
    return this.productes;
  }

  getById(id: number): Producte | undefined{
    return PRODUCTES.find(p => p.id === id);
  }

  afegir(dades: Omit<Producte, 'id'>): void{
    const nouId = Math.max(...PRODUCTES.map(p => p.id)) + 1;
    this.productes.push({id: nouId, ...dades});
  }

  //metode eliminar(id)
  //get per categoria
  //capcalera mostri quants productes esgotats
}
