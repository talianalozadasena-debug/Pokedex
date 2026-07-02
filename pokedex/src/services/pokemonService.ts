const API_URL = "https://pokeapi.co/api/v2";

export const getPokemons = async () => {

    const response = await fetch(
        `${API_URL}/pokemon?limit=150`
    );

    const data = await response.json();

    const pokemonList = await Promise.all(

        data.results.map(async (jairo: any) => {

            const response = await fetch(jairo.url);

            const details = await response.json();

            return {

                id: details.id,

                name: details.name,

                image: details.sprites.front_default,

                type: details.types[0].type.name

            }

        })

    );

    return pokemonList;

}

export const getPokemonById = async (id: string) => {

    const response = await fetch(`${API_URL}/pokemon/${id}`);

    const data = await response.json();

    return {

        id: data.id,

        name: data.name,

        image: data.sprites.front_default,

        type: data.types[0].type.name,

        height: data.height,

        weight: data.weight,

        abilities: data.abilities.map(
            (ability: any) => ability.ability.name
        )

    }

}

export const getPokemonDescription = async (id: string) => {

    const response = await fetch(`${API_URL}/pokemon-species/${id}`);

    const data = await response.json();

    const description = data.flavor_text_entries.find(
        (entry: any) => entry.language.name === "es"
    );

    return description
        ? description.flavor_text.replace(/\n|\f/g, " ")
        : "No hay descripción disponible.";

}