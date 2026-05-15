import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  types: Array<{ type: { name: string } }>;
  abilities: Array<{ ability: { name: string } }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
}

export interface PokemonListResult {
  name: string;
  url: string;
}

interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListResult[];
}

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private readonly http: HttpClient) {}

  getPokemon(nameOrId: string): Observable<Pokemon> {
    const id = nameOrId.trim().toLowerCase();
    return this.http.get<Pokemon>(`${this.apiUrl}/${id}`);
  }

  getPokemonList(limit = 20, offset = 0): Observable<PokemonListResult[]> {
    const params = `?limit=${limit}&offset=${offset}`;
    return this.http
      .get<PokemonListResponse>(`${this.apiUrl}${params}`)
      .pipe(map((response) => response.results));
  }
}
