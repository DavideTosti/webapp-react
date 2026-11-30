import { useEffect } from "react";
import { useState } from "react";

export default function AvventurePage() {
  //fetch delle avventure
  const [avventure, setAvventure] = useState([]);

  useEffect(() => {
    async function fetchAvventure() {
      const rispostaFetch = await fetch("http://localhost:3000/avventure");
      const listaAvventure = await rispostaFetch.json();
      setAvventure(listaAvventure);
    }
  }, []);
  return (
    <div className="flex flex-col items-center gap-5">
      <p>sezione con tutte le avventure visibili</p>
    </div>
  );
}
