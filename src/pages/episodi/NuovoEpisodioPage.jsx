import { useState } from "react";
import { backendAPI } from "../../libs/vars";
import { useNavigate, useParams } from "react-router";

export default function NuovoEpisodioPage() {
  const { slugAvventura } = useParams();

  const navigate = useNavigate();

  const [fields, setFields] = useState({
    titoloEpisodio: "",
    numeroEpisodio: 1,
    riassuntoEpisodio: "",
    descrizioneCompletaEpisodio: "",
    linkEpisodio: "",
  });

  const handleChange = (event) =>
    setFields((precedenti) => ({
      ...precedenti,
      [event.target.name]: event.target.value,
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await fetch(
      `${backendAPI}avventure/${slugAvventura}/episodi`,
      {
        method: "POST",
        body: JSON.stringify(fields),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const dati = await response.json();

    navigate(`/avventure/${slugAvventura}/episodi/${dati.slugEpisodio}`);
  };

  return (
    <section className="flex flex-col items-start w-full">
      <h2 className="titolo secondario mb-5">Nuovo Episodio</h2>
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
          Crea episodio
        </button>
      </form>
    </section>
  );
}
