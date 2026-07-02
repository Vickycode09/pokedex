import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';
import { IPokemon } from '../interfaces/Ipokemon';

@Injectable({
  providedIn: 'root',
})
export class SPokemon {
  private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon/';
  private nextUrl = `${this.URL_BASE}?limit=20&offset=0`;

  async getPokemons(): Promise<IPokemon[] | null> {
    if (!this.nextUrl) {
      return null;
    }

    const response = await CapacitorHttp.get({ url: this.nextUrl, params: {} });
    console.log('La respuesta es: ', response);

    const pokemons: IPokemon[] = [];
    if (response.data) {
      const result = (response.data as any).results as any[];
      this.nextUrl = (response.data as any).next;

      const promises: Promise<HttpResponse>[] = [];
      result.forEach((pokemon: any) => {
        const urlPokemon = pokemon.url;
        promises.push(CapacitorHttp.get({ url: urlPokemon, params: {} }));
      });

      const responses = await Promise.all(promises);
      responses.forEach((respoPokemon: any) => {
        const pokemon = this.processPokemon(respoPokemon.data);
        pokemons.push(pokemon);
      });
    }

    return pokemons;
  }

  private processPokemon(pokemonData: any): IPokemon {
    const pokemon: IPokemon = {
      id: pokemonData.id.toString(),
      name: pokemonData.name,
      type1: pokemonData.types[0].type.name,
      sprite: pokemonData.sprites.front_default,
      height: (pokemonData.height / 10).toString(),
      weight: (pokemonData.weight / 10).toString(),
      stats: pokemonData.stats.map((stat: any) => ({
        base_stat: stat.base_stat.toString(),
        name: stat.stat.name,
      })),
      abilities: pokemonData.abilities
        .filter((ability: any) => !ability.is_hidden)
        .map((ability: any) => ability.ability.name),
    };

    if (pokemonData.types[1]) {
      pokemon.type2 = pokemonData.types[1].type.name;
    }

    const hiddenAbility = pokemonData.abilities.find((ability: any) => ability.is_hidden);
    if (hiddenAbility) {
      pokemon.hiddenAbility = hiddenAbility.ability.name;
    }

    return pokemon;
  }
}
