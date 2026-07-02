import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PokemonCard from "../components/PokemonCard";
import { getPokemons } from "../services/pokemonService";

function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      const data = await getPokemons();
      setPokemons(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPokemons = pokemons.filter((pokemon: any) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 className="text-center mt-5">Cargando Pokémon...</h2>;
  }

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />

      <div className="container mt-4">
        <h1 className="mb-4">🎮 Pokédex</h1>

        <div className="row">
          {filteredPokemons.map((pokemon: any) => (
            <div className="col-md-3 mb-4" key={pokemon.id}>
             <PokemonCard
                id={pokemon.id}
                name={pokemon.name}
                image={pokemon.image}
                type={pokemon.type}
            />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;