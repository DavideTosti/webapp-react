import { useState } from "react";
import { useNavigate } from "react-router";
import { backendAPI } from "../../libs/vars";
export default function NuovaAvventuraPage() {
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    titoloAvventura: "",
    descrizioneAvventura: "",
    sistemaGioco: "",
    status: "IN_CORSO",
  });

  const handleChange = (event) =>
    setFields((precedenti) => ({
      ...precedenti,
      [event.target.name]: event.target.value,
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();

    const response = await fetch(`${backendAPI}avventure`, {
      method: "POST",
      body: JSON.stringify(fields),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const dati = await response.json();

    navigate(`/avventure/${dati.slugAvventura}`);
  };

  return (
    <section className="flex flex-col items-start w-full">
      <h2 className="titolo secondario mb-5">Nuova Avventura</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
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
          <label htmlFor="descrizioneAvventura">
            Descrizione dell'Avventura
          </label>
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
          Crea avventura
        </button>
      </form>
    </section>
  );
}
