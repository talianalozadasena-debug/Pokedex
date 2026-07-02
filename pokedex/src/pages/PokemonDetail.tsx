import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {getPokemonById,getPokemonDescription,}
 from "../services/pokemonService";

function PokemonDetail() {
  const { id } = useParams();

  const [pokemon, setPokemon] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemon = async () => {
      if (!id) return;

      const data = await getPokemonById(id);
      const desc = await getPokemonDescription(id);

      setPokemon(data);
      setDescription(desc);
      setLoading(false);
    };

    loadPokemon();
  }, [id]);

  if (loading) {
    return <h2 className="text-center mt-5">Cargando...</h2>;
  }

  return (
    <div className="container mt-4">

  
      <div className="text-center">

        <img
          src={pokemon.image}
          alt={pokemon.name}
          style={{ width: "180px" }}
        />

        <h1 className="text-capitalize">{pokemon.name}</h1>

        <p><strong>ID:</strong> {pokemon.id}</p>

        <p><strong>Tipo:</strong> {pokemon.type}</p>

        <p><strong>Altura:</strong> {pokemon.height / 10} m</p>

        <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>

        <h3>Descripción</h3>

        <p>{description}</p>

        <h3>Habilidades</h3>

        {pokemon.abilities.map((ability: string) => (
          <p key={ability}>• {ability}</p>
        ))}

      </div>

    </div>
  );
}

export default PokemonDetail;