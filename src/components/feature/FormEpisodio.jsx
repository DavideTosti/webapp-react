import { useState } from "react";
import { backendAPI } from "../../libs/vars";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";

export default function FormEpisodio({ episodioDaAggiornare }) {
  const { slugAvventura, slugEpisodio } = useParams();

  const navigate = useNavigate();

  const [fields, setFields] = useState({
    titoloEpisodio: "",
    numeroEpisodio: 1,
    riassuntoEpisodio: "",
    descrizioneCompletaEpisodio: "",
    linkEpisodio: "",
    immagineEpisodio: null,
  });

  useEffect(() => {
    async function fetchEpisodio() {
      if (episodioDaAggiornare) {
        const response = await fetch(
          `${backendAPI}avventure/${slugAvventura}/episodi/${episodioDaAggiornare}`,
        );

        if (!response.ok) return;

        const dati = await response.json();
        setFields({
          titoloEpisodio: dati.titoloEpisodio,
          numeroEpisodio: dati.numeroEpisodio,
          riassuntoEpisodio: dati.riassuntoEpisodio,
          descrizioneCompletaEpisodio: dati.descrizioneCompletaEpisodio,
          linkEpisodio: dati.linkEpisodio,
        });
      }
    }
    fetchEpisodio();
  }, [episodioDaAggiornare, slugAvventura, slugEpisodio]);

  const handleChange = (event) =>
    setFields((precedenti) => ({
      ...precedenti,
      [event.target.name]: event.target.value,
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    const url = episodioDaAggiornare
      ? `${backendAPI}avventure/${slugAvventura}/episodi/${episodioDaAggiornare}`
      : `${backendAPI}avventure/${slugAvventura}/episodi`;

    const metodo = episodioDaAggiornare ? "PATCH" : "POST";

    const response = await fetch(url, {
      method: metodo,
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const dati = await response.json();

    const nuovoSlug = dati.slugEpisodio ?? episodioDaAggiornare;

    navigate(`/avventure/${slugAvventura}/episodi/${nuovoSlug}`);
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
      <div className="flex flex-row gap-5">
        <div className="flex flex-col gap-2 w-9/10 justify-end">
          <label htmlFor="titoloEpisodio">Titolo dell'Episodio</label>
          <input
            type="text"
            name="titoloEpisodio"
            id="titoloEpisodio"
            className="border border-[#fbb2cb] p-2 rounded-2xl"
            value={fields.titoloEpisodio}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2 w-1/10">
          <label htmlFor="numeroEpisodio">Numero dell'Episodio</label>
          <input
            type="number"
            name="numeroEpisodio"
            id="numeroEpisodio"
            className="border border-[#fbb2cb] p-2 rounded-2xl"
            value={fields.numeroEpisodio}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="riassuntoEpisodio">Riassunto dell'Episodio</label>
        <textarea
          name="riassuntoEpisodio"
          id="riassuntoEpisodio"
          rows={6}
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.riassuntoEpisodio}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="descrizioneCompletaEpisodio">
          Descrizione completa dell'Episodio
        </label>
        <textarea
          name="descrizioneCompletaEpisodio"
          id="descrizioneCompletaEpisodio"
          rows={6}
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.descrizioneCompletaEpisodio}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="sistemaGioco">Link</label>
        <input
          type="text"
          name="linkEpisodio"
          id="linkEpisodio"
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.linkEpisodio}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="btn ">
        {episodioDaAggiornare ? "Aggiorna episodio" : "Crea episodio"}
      </button>
    </form>
  );
}
