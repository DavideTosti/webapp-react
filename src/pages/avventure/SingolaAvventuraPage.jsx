import { useEffect } from "react";
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";
import Alert from "../../components/ui/Alert";
import EpisodiPage from "../episodi/EpisodiPage";
import CancellaAvventura from "../../components/feature/CancellaAvventura";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingolaAvventuraPage() {
  const { isAuthenticated } = useAuth0();
  const { slugAvventura } = useParams();

  const navigate = useNavigate();

  const [avventura, setAvventura] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAvventura() {
      try {
        setIsLoading(true);

        const response = await fetch(`${backendAPI}avventure/${slugAvventura}`);
        if (!response.ok) {
          if (response.status === 404 || response.status === 400) {
            navigate("/404");
            return;
          } else {
            throw new Error("Errore nel recupero dell'avventura");
          }
        }

        const datiAvventura = await response.json();
        setAvventura(datiAvventura);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAvventura();
  }, [slugAvventura, navigate]);
  return (
    <section>
      {isLoading && <Loader />}
      {error && <Alert type="error">{error}</Alert>}
      {avventura && (
        <>
          {isAuthenticated && (
            <div>
              <Link to={`/avventure/${slugAvventura}/modifica-avventura`}>
                <p>Modifica avventura</p>
              </Link>
              <CancellaAvventura titoloAvventura={avventura.titoloAvventura} />
            </div>
          )}
          <div className="flex flex-row gap-5 justify-between mb-5 items-end">
            <h2 className="titolo secondario">{avventura.titoloAvventura}</h2>
            <div className="flex flex-row gap-5 items-end underline aside-blue">
              <p>{avventura.sistemaGioco}</p>
              <p>{avventura.status}</p>
            </div>
          </div>

          <img
            src={
              avventura.immagineAvventura
                ? backendAPI + avventura.immagineAvventura
                : "/assets/placeholder.jpg"
            }
            alt={avventura.titoloAvventura}
            className="w-full rounded-md"
          />

          <p className="pt-5">{avventura.descrizioneAvventura}</p>
          <EpisodiPage />
        </>
      )}
    </section>
  );
}
