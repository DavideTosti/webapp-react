import { useEffect } from "react";
import { useState } from "react";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";
import { Link } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

export default function AvventurePage() {
  const { isAuthenticated } = useAuth0();
  //fetch delle avventure
  const [avventure, setAvventure] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchAvventure() {
      setIsLoading(true);

      const rispostaFetch = await fetch(`${backendAPI}avventure`);

      const listaAvventure = await rispostaFetch.json();
      setAvventure(listaAvventure);
      setIsLoading(false);
    }
    fetchAvventure();
  }, []);
  return (
    <div className="flex flex-col items-start gap-5">
      {/**div contenitore principale */}

      {isLoading && <Loader />}

      {isAuthenticated && (
        <div className="">
          <Link
            to={"/avventure/nuova-avventura"}
            className="testo secondario uppercase underline"
          >
            Crea nuova avventura
          </Link>
        </div>
      )}
      {/**card per ogni avventura */}
      {avventure.map((avventura) => (
        <card className="flex flex-col items-start gap-5 w-full">
          <div className="relative w-full">
            <div className="h-[2px] bg-gradient-to-r from-[#79D1D5] to-[#C07D95] relative z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#79D1D5] to-[#C07D95] blur-[5px] opacity-100" />
          </div>

          <div className="flex flex-row items-start gap-5">
            <img
              src={
                avventura.immagineAvventura
                  ? backendAPI + avventura.immagineAvventura
                  : "/assets/placeholder.jpg"
              }
              alt={avventura.titoloAvventura}
              className="w-50"
            />

            <div key={avventura.id} className="flex flex-col grow gap-5">
              <Link to={`/avventure/${avventura.slugAvventura}`}>
                <h3 className="titolo secondario text-3xl">
                  {avventura.titoloAvventura}
                </h3>
              </Link>
              <div className="flex flex-row gap-5 underline aside-blue">
                <p>{avventura.sistemaGioco}</p>
                <p>{avventura.status}</p>
              </div>
              <p className="secondario">
                Numero episodi: {avventura.episodi?.length ?? 0}
              </p>
              <p>{avventura.descrizioneAvventura}</p>
            </div>
          </div>
        </card>
      ))}
    </div>
  );
}
