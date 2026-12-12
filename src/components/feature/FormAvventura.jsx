import { useState } from "react";
import { backendAPI } from "../../libs/vars";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";

export default function FormAvventura({ avventuraDaAggiornare }) {
  const { slugAvventura } = useParams();
  const { isLoading, isAuthenticated, getAccessTokenSilently } = useAuth0();

  const navigate = useNavigate();

  const [fields, setFields] = useState({
    titoloAvventura: "",
    descrizioneAvventura: "",
    sistemaGioco: "",
    status: "IN_CORSO",
    immagineAvventura: null,
  });

  const [immagineAttuale, setImmagineAttuale] = useState(null);

  useEffect(() => {
    async function fetchAvventura() {
      if (avventuraDaAggiornare) {
        const response = await fetch(
          `${backendAPI}avventure/${avventuraDaAggiornare}`,
        );

        if (!response.ok) return;

        const dati = await response.json();
        setFields({
          titoloAvventura: dati.titoloAvventura,
          descrizioneAvventura: dati.descrizioneAvventura,
          sistemaGioco: dati.sistemaGioco,
          status: dati.status,
          immagineAvventura: dati.immagineAvventura,
        });

        setImmagineAttuale(dati.immagineAvventura);
      }
    }
    fetchAvventura();
  }, [avventuraDaAggiornare, slugAvventura]);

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

    const url = avventuraDaAggiornare
      ? `${backendAPI}avventure/${avventuraDaAggiornare}`
      : `${backendAPI}avventure`;

    const metodo = avventuraDaAggiornare ? "PATCH" : "POST";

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
        throw new Error(fields.titoloAvventura + " non trovata");
      } else if (response.status === 401) {
        throw new Error(
          `Non hai i permessi per  ${avventuraDaAggiornare ? "aggiornare" : "creare"} l'avventura`,
        );
      } else {
        throw new Error(
          `Errore durante ${avventuraDaAggiornare ? "l'aggiornamento" : "la creazione"} di ${fields.titoloAvventura}`,
        );
      }
    }

    const dati = await response.json();

    const nuovoSlug = dati.slugAvventura ?? avventuraDaAggiornare;

    navigate(`/avventure/${nuovoSlug}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full">
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="titoloAvventura">Titolo dell'Avventura</label>
        <input
          type="text"
          name="titoloAvventura"
          id="titoloAvventura"
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.titoloAvventura}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="immagineAvventura">Immagine dell'Avventura</label>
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
              name="immagineAvventura"
              id="immagineAvventura"
              className="border border-[#fbb2cb] p-2 rounded-2xl"
              accept="image/*"
              onChange={(event) =>
                setFields((precedenti) => ({
                  ...precedenti,
                  immagineAvventura: event.target.files[0],
                }))
              }
            />

            <button
              type="button"
              onClick={() => {
                setFields((precedenti) => ({
                  ...precedenti,
                  immagineAvventura: "",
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
        <label htmlFor="descrizioneAvventura">Descrizione dell'Avventura</label>
        <textarea
          name="descrizioneAvventura"
          id="descrizioneAvventura"
          rows={6}
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.descrizioneAvventura}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor="sistemaGioco">Sistema di gioco</label>
        <input
          type="text"
          name="sistemaGioco"
          id="sistemaGioco"
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.sistemaGioco}
          onChange={handleChange}
        />
      </div>
      <div className="flex flex-row gap-5 w-full items-center">
        <label htmlFor="status">Status</label>
        <select
          name="status"
          id="status"
          className="border border-[#fbb2cb] p-2 rounded-2xl"
          value={fields.status}
          onChange={handleChange}
        >
          <option
            value="IN_CORSO"
            className="border bg-[#002021] p-2 rounded-2xl secondario"
          >
            In corso
          </option>
          <option
            value="COMPLETATA"
            className="border bg-[#002021] p-2 rounded-2xl secondario"
          >
            Completata
          </option>
          <option
            value="CANCELLATA"
            className="border bg-[#002021] p-2 rounded-2xl secondario"
          >
            Cancellata
          </option>
        </select>
      </div>
      <button type="submit" className="btn ">
        {avventuraDaAggiornare ? "Aggiorna" : "Crea"} avventura
      </button>
    </form>
  );
}
