import { useState } from "react";
export default function NuovaAvventuraPage() {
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

  return (
    <section className="flex flex-col items-start w-full">
      <h2 className="text-[#DD97B0] text-4xl mb-5 font-bold">
        Nuova Avventura
      </h2>
      <form method="post" className="flex flex-col gap-5 w-full">
        <div className="flex flex-col gap-2 w-full">
          <label htmlFor="titoloAvventura">Titolo dell'Avventura</label>
          <input
            type="text"
            name="titoloAvventura"
            id="titoloAvventura"
            className="border border-[#DD97B0] p-2 rounded-2xl"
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
            className="border border-[#DD97B0] p-2 rounded-2xl"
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
            className="border border-[#DD97B0] p-2 rounded-2xl"
            value={fields.sistemaGioco}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-row gap-5 w-full items-center">
          <label htmlFor="status">Status</label>
          <select
            name="status"
            id="status"
            className="border border-[#DD97B0] p-2 rounded-2xl"
            value={fields.status}
            onChange={handleChange}
          >
            <option
              value="IN_CORSO"
              className="border border-[#DD97B0] bg-[#002021] p-2 rounded-2xl"
            >
              In corso
            </option>
            <option
              value="COMPLETATA"
              className="border border-[#DD97B0] bg-[#002021] p-2 rounded-2xl"
            >
              Completata
            </option>
            <option
              value="CANCELLATA"
              className="border border-[#DD97B0] bg-[#002021] p-2 rounded-2xl"
            >
              Cancellata
            </option>
          </select>
        </div>
      </form>
    </section>
  );
}
