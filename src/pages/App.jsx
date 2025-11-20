import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function App() {
  const [allPokemon, setAllPokemon] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadPokemon() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10000");
      const data = await res.json();
      setAllPokemon(data.results); // [{name, url}, ...]
    }
    loadPokemon();
  }, []);

  const filtered = allPokemon.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pokémon Search</h1>

      <input
        type="text"
        placeholder="Search Pokémon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />

      {search && (
        <ul>
          {filtered.slice(0, 10).map((pokemon) => (
            <li key={pokemon.name}>
              <Link to={`/pokemon/${pokemon.name}`}>
                {pokemon.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
