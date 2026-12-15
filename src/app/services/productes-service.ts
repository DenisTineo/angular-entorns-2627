import { Injectable } from '@angular/core';
import { Producte } from '../interfaces/producte';
import { PRODUCTES } from '../data/productes';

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
}
