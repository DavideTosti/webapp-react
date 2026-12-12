import { useState } from "react";
import { backendAPI } from "../../libs/vars";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

export default function FormEpisodio({ episodioDaAggiornare }) {
  const { isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();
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

  const [immagineAttuale, setImmagineAttuale] = useState(null);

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
          immagineEpisodio: dati.immagineEpisodio,
          linkEpisodio: dati.linkEpisodio,
        });
        setImmagineAttuale(dati.immagineEpisodio);
      }
    }
    fetchEpisodio();
  }, [episodioDaAggiornare, slugAvventura, slugEpisodio]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/404");
      return;
    }
  }, [isLoading, isAuthenticated, navigate]);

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

    const formData = new FormData();

    for (const key in fields) {
      if (fields[key] !== null) formData.append(key, fields[key]);
    }

    const token = await getAccessTokenSilently();

    const response = await fetch(url, {
      method: metodo,
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(fields.titoloEpisodio + " non trovato");
      } else if (response.status === 401) {
        throw new Error(
          `Non hai i permessi per  ${episodioDaAggiornare ? "aggiornare" : "creare"} l'episodio`,
        );
      } else {
        throw new Error(
          `Errore durante ${episodioDaAggiornare ? "l'aggiornamento" : "la creazione"} di ${fields.titoloEpisodio}`,
        );
      }
    }

    const dati = await response.json();

    const nuovoSlug = dati.slugEpisodio ?? episodioDaAggiornare;

    navigate(`/avventure/${slugAvventura}/episodi/${nuovoSlug}`);
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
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
        <label htmlFor="immagineEpisodio">Immagine dell'Episodio</label>
        <div className="flex flex-row gap-5 items-start">
          <img
            src={
              immagineAttuale
                ? backendAPI + immagineAttuale
                : "/assets/placeholder.jpg"
            }
            alt={fields.titoloAvventura}
            className="w-40 rounded-md"
          />
          <div className="flex flex-col gap-2">
            <input
              type="file"
              name="immagineEpisodio"
              id="immagineEpisodio"
              className="border border-[#fbb2cb] p-2 rounded-2xl"
              accept="image/*"
              onChange={(event) =>
                setFields((precedenti) => ({
                  ...precedenti,
                  immagineEpisodio: event.target.files[0],
                }))
              }
            />

            <button
              type="button"
              onClick={() => {
                setFields((precedenti) => ({
                  ...precedenti,
                  immagineEpisodio: "",
                }));
                setImmagineAttuale(null);
              }}
              className="border border-[#fbb2cb] p-2 rounded-2xl"
            >
              Rimuovi immagine
            </button>
          </div>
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
        {episodioDaAggiornare ? "Aggiorna" : "Crea"} episodio
      </button>
    </form>
  );
}
