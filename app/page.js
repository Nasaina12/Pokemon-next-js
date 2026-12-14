"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [pokemons, setPokemons] = useState([]);

  const [search, setSearch] = useState("");

  const [selected, setSelected] = useState(null);


  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then((response) => response.json())
      .then((data) => {
        // On ajoute un numéro (id) à chaque Pokémon
        const list = [];
        for (let i = 0; i < data.results.length; i++) {
          list.push({
            id: i + 1,
            name: data.results[i].name,
          });
        }
        setPokemons(list);
      });
  }, []);


  function openPokemon(name) {
    fetch("https://pokeapi.co/api/v2/pokemon/" + name)
      .then((response) => response.json())
      .then((data) => {
        setSelected(data);
      });
  }


  const filtered = pokemons.filter((pokemon) =>
    pokemon.name.includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="titre">Liste des Pokémon</h1>

      {/* Barre de recherche */}
      <div className="search-box">
        <input
          className="search"
          type="text"
          placeholder="Rechercher un Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Liste des cartes */}
      <div className="container">
        {filtered.map((pokemon) => (
          <div
            className="card"
            key={pokemon.id}
            onClick={() => openPokemon(pokemon.name)}
          >
            <h2 className="id">ID : {pokemon.id}</h2>
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
              alt={pokemon.name}
            />
            <h3>{pokemon.name}</h3>
          </div>
        ))}
      </div>

      {selected && (
        <div className="overlay">
          <div className="modal">
            <button className="close" onClick={() => setSelected(null)}>
              Fermer
            </button>

            <h2 className="id">ID : {selected.id}</h2>
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${selected.id}.png`}
              alt={selected.name}
            />
            <h3>{selected.name}</h3>

            <p>Taille : {selected.height / 10} m</p>
            <p>Poids : {selected.weight / 10} kg</p>

            <p>Types :</p>
            {selected.types.map((t) => (
              <p key={t.type.name}>- {t.type.name}</p>
            ))}

            <p>Statistiques :</p>
            {selected.stats.map((s) => (
              <p key={s.stat.name}>
                - {s.stat.name} : {s.base_stat}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
