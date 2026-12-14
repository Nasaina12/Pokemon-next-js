"use client";

import { useEffect, useState } from "react";

type PokemonItem = {
  name: string;
  url: string;
};

type PokemonDetails = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string }; is_hidden: boolean }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

const API = "https://pokeapi.co/api/v2/pokemon";

const imageUrl = (id: number | string) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// L'URL est du type ".../pokemon/25/" -> on récupère l'id 25
const getId = (url: string) => Number(url.split("/").filter(Boolean).pop());

export default function Home() {
  const [pokemons, setPokemons] = useState<PokemonItem[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PokemonDetails | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}?limit=151`)
      .then((response) => response.json())
      .then((data) => setPokemons(data.results))
      .catch(() => setError("Impossible de charger la liste des Pokémon."));
  }, []);

  // Fermer la fenêtre avec la touche Échap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openPokemon = (name: string) => {
    setLoadingDetails(true);
    setError("");
    fetch(`${API}/${name}`)
      .then((response) => response.json())
      .then((data: PokemonDetails) => setSelected(data))
      .catch(() => setError("Impossible de charger les informations."))
      .finally(() => setLoadingDetails(false));
  };

  const filtered = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      <h1 className="titre">Liste des Pokémon</h1>

      <div className="search-box">
        <input
          type="text"
          className="search"
          placeholder="Rechercher un Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && <p className="message">{error}</p>}
      {!error && pokemons.length > 0 && filtered.length === 0 && (
        <p className="message">Aucun Pokémon trouvé.</p>
      )}

      <div className="container">
        {filtered.map((pokemon) => {
          const id = getId(pokemon.url);
          return (
            <div
              className="card"
              key={pokemon.name}
              onClick={() => openPokemon(pokemon.name)}
            >
              <h2 className="id">ID : {id}</h2>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl(id)} alt={pokemon.name} loading="lazy" />

              <h3>{pokemon.name}</h3>
            </div>
          );
        })}
      </div>

      {loadingDetails && <p className="message">Chargement...</p>}

      {selected && (
        <div className="overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>
              ✕
            </button>

            <h2 className="id">#{selected.id}</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl(selected.id)} alt={selected.name} />
            <h3 className="modal-name">{selected.name}</h3>

            <div className="types">
              {selected.types.map((t) => (
                <span className={`type type-${t.type.name}`} key={t.type.name}>
                  {t.type.name}
                </span>
              ))}
            </div>

            <div className="infos">
              <p>
                <strong>Taille :</strong> {selected.height / 10} m
              </p>
              <p>
                <strong>Poids :</strong> {selected.weight / 10} kg
              </p>
              <p>
                <strong>Expérience de base :</strong> {selected.base_experience}
              </p>
              <p>
                <strong>Capacités :</strong>{" "}
                {selected.abilities.map((a) => a.ability.name).join(", ")}
              </p>
            </div>

            <div className="stats">
              {selected.stats.map((s) => (
                <div className="stat" key={s.stat.name}>
                  <span className="stat-name">{s.stat.name}</span>
                  <div className="bar">
                    <div
                      className="bar-fill"
                      style={{ width: `${Math.min(s.base_stat, 150) / 1.5}%` }}
                    />
                  </div>
                  <span className="stat-value">{s.base_stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
