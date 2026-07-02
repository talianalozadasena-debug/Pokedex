
import { Link } from "react-router-dom";

interface PokInter {
  id: number;
  name: string;
  image: string;
  type: string;
}

function PokemonCard({ id, name, image, type }: PokInter) {
  return (
    <Link
      to={`/pokemon/${id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="card m-2">

        <img
          src={image}
          className="card-img-top"
          alt={name}
        />

        <div className="card-body">

          <h3>{name}</h3>

          <p>Tipo: {type}</p>

        </div>

      </div>
    </Link>
  );
}

export default PokemonCard;