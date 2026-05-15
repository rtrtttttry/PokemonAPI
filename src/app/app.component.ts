import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';
import { PokemonService, Pokemon, PokemonListResult } from './pokemon.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'PokeAPI Search';
  pokemonName = '';
  pokemon: Pokemon | null = null;
  loading = false;
  error = '';

  pokemonList: PokemonListResult[] = [];
  listLoading = false;
  listError = '';

  private readonly pokemonService = inject(PokemonService);

  searchPokemon(): void {
    const query = this.pokemonName.trim();

    if (!query) {
      this.error = 'Enter a Pokémon name or ID.';
      this.pokemon = null;
      return;
    }

    this.loading = true;
    this.error = '';
    this.pokemon = null;

    this.pokemonService.getPokemon(query).subscribe({
      next: (pokemon) => {
        this.pokemon = pokemon;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.error = `Pokémon not found: "${query}"`;
        } else {
          this.error = 'Unable to load Pokémon details. Try again later.';
        }
      }
    });
  }

  ngOnInit(): void {
    this.loadPokemonList();
  }

  clear(): void {
    this.pokemonName = '';
    this.pokemon = null;
    this.error = '';
    this.loading = false;
  }

  loadPokemonList(): void {
    this.listLoading = true;
    this.listError = '';
    this.pokemonList = [];

    this.pokemonService.getPokemonList(20, 0).subscribe({
      next: (list) => {
        this.pokemonList = list;
        this.listLoading = false;
      },
      error: () => {
        this.listLoading = false;
        this.listError = 'Unable to load Pokémon list. Please try again.';
      }
    });
  }

  selectPokemon(name: string): void {
    this.pokemonName = name;
    this.searchPokemon();
  }

  formatStatName(name: string): string {
    return name.replace('-', ' ').replace(/\b\w/g, (match) => match.toUpperCase());
  }
}
