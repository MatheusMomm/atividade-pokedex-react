
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [historico, setHistorico] = useState([]);

  useEffect(() => {
    if (!busca) return;

    setCarregando(true);
    setErro("");
    setPokemon(null);

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Pokémon não encontrado");
        }

        return resposta.json();
      })
      .then((dados) => {
        setPokemon(dados);

        setHistorico((anterior) => {
          if (anterior.includes(dados.name)) {
            return anterior;
          }

          return [dados.name, ...anterior].slice(0, 5);
        });
      })
      .catch(() => {
        setErro("Pokémon não encontrado! Tente novamente.");
        setPokemon(null);
      })
      .finally(() => {
        setCarregando(false);
      });
  }, [busca]);

  function pesquisar() {
    const nomeFormatado = nome.trim().toLowerCase();

    if (nomeFormatado === "") {
      setErro("Digite o nome de um Pokémon!");
      setPokemon(null);
      return;
    }

    setBusca(nomeFormatado);
  }

  function pokemonAleatorio() {
    const numero = Math.floor(Math.random() * 151) + 1;

    setNome(String(numero));
    setBusca(String(numero));
  }

  return (
    <div className="pagina">
      <main className="container">

        <h1>Minha Pokédex</h1>

        <p className="descricao">
          Encontre seu Pokémon favorito!
        </p>

        <div className="area-busca">
          <input
            type="text"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            onKeyDown={(evento) => {
              if (evento.key === "Enter") {
                pesquisar();
              }
            }}
            placeholder="Digite o nome ou número"
          />

          <button onClick={pesquisar}>
            Buscar
          </button>
        </div>

        <button
          className="botao-aleatorio"
          onClick={pokemonAleatorio}
        >
          Pokémon aleatório
        </button>

        {carregando && (
          <p className="carregando">
            Carregando Pokémon...
          </p>
        )}

        {erro && (
          <p className="erro">
            {erro}
          </p>
        )}

        {pokemon && !carregando && (
          <section className="cartao">

            <h2>{pokemon.name}</h2>

            <p>Número: #{pokemon.id}</p>

            <img
              src={
                pokemon.sprites.other?.["official-artwork"]?.front_default ||
                pokemon.sprites.front_default
              }
              alt={pokemon.name}
            />

            <div className="informacao">
              <strong>Tipo(s):</strong>{" "}
              {pokemon.types
                .map((item) => item.type.name)
                .join(", ")}
            </div>

            <div className="informacao">
              <strong>Altura:</strong> {pokemon.height / 10} m
            </div>

            <div className="informacao">
              <strong>Peso:</strong> {pokemon.weight / 10} kg
            </div>

          </section>
        )}


      </main>
    </div>
  );
}

export default App;