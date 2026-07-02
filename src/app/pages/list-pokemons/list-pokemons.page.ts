import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardContent, IonCol, IonContent, IonGrid, IonHeader, IonImg, IonRow, IonText, IonTitle, IonToolbar, LoadingController } from '@ionic/angular/standalone';
import { SPokemon } from 'src/app/services/spokemon';
import { IPokemon } from 'src/app/interfaces/Ipokemon';

@Component({
  selector: 'app-list-pokemons',
  templateUrl: './list-pokemons.page.html',
  styleUrls: ['./list-pokemons.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonImg, IonText]
})
export class ListPokemonsPage implements OnInit {

  private pokemonService: SPokemon = inject(SPokemon);
  private loadingController: LoadingController = inject(LoadingController);
  pokemons: IPokemon[] = [];

  typeLabels: Record<string, string> = {
    grass: 'PLANTA',
    fire: 'FUEGO',
    water: 'AGUA',
    electric: 'ELECTRICO',
    ice: 'HIELO',
    ground: 'TIERRA',
    rock: 'ROCA',
    ghost: 'FANTASMA',
    fairy: 'HADA',
    poison: 'VENENO',
    bug: 'BICHO',
    dragon: 'DRAGON',
    psychic: 'PSIQUICO',
    fighting: 'LUCHA',
    normal: 'NORMAL',
    flying: 'VOLADOR',
    steel: 'ACERO',
    dark: 'SINIestro'.toUpperCase(),
  };

  typeClasses: Record<string, string> = {
    grass: 'type-grass',
    fire: 'type-fire',
    water: 'type-water',
    electric: 'type-electric',
    ice: 'type-ice',
    ground: 'type-ground',
    rock: 'type-rock',
    ghost: 'type-ghost',
    fairy: 'type-fairy',
    poison: 'type-poison',
    bug: 'type-bug',
    dragon: 'type-dragon',
    psychic: 'type-psychic',
    fighting: 'type-fighting',
    normal: 'type-normal',
    flying: 'type-flying',
    steel: 'type-steel',
    dark: 'type-dark',
  };

  constructor() { }

  ngOnInit(): void {
  }

  getTypeLabel(type: string): string {
    return type ? this.typeLabels[type] || type.toUpperCase() : '';
  }

  getTypeClass(type: string): string {
    return this.typeClasses[type] || 'type-default';
  }

  ionViewWillEnter() {
    this.getMorePokemons();
  }

  async getMorePokemons() {
    //constante para almacenar la promesa
    const promisePokemons = this.pokemonService.getPokemons();

    if (promisePokemons) {
      //se crea el controlador para el ion-loading
      const loading = await this.loadingController.create({
        message: 'Cargando...',
      });
      await loading.present(); // hace que se muestre el loading

      promisePokemons
        .then((pokemons: IPokemon[] | null) => {
          if (pokemons) {
            //El nuevo arreglo de pokemons obtenidos se concatena con el de la clase interna
            this.pokemons = this.pokemons.concat(pokemons);
          }
        })
        .catch((error) => console.log(error))
        .finally(() => loading.dismiss()); // se cierra el loading
    }
  }
}
