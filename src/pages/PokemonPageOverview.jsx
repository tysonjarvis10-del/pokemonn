import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PokemonPageOverview() {
  const { pokemonName } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    async function loadData() {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
      const data = await res.json();
      setPokemon(data);
    }
    loadData();
  }, [pokemonName]);

  if (!pokemon) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Back</Link>
      <h1>{pokemon.name}</h1>

      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={150}
      />

      <h3>Base Experience: {pokemon.base_experience}</h3>

      <h3>Types:</h3>
      <ul>
        {pokemon.types.map((t) => (
          <li key={t.type.name}>{t.type.name}</li>
        ))}
      </ul>

      <h3>Abilities:</h3>
      <ul>
        {pokemon.abilities.map((a) => (
          <li key={a.ability.name}>{a.ability.name}</li>
        ))}
      </ul>
    </div>
  );
}
