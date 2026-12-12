import { useEffect } from "react";
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";
import Alert from "../../components/ui/Alert";
import CancellaEpisodio from "../../components/feature/CancellaEpisodio";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingoloEpisodioPage() {
  const { isAuthenticated } = useAuth0();
  const { slugAvventura, slugEpisodio } = useParams();

  const navigate = useNavigate();

  const [episodio, setEpisodio] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEpisodio() {
      try {
        setIsLoading(true);

        const response = await fetch(
          `${backendAPI}avventure/${slugAvventura}/episodi/${slugEpisodio}`,
        );
        if (!response.ok) {
          if (response.status === 404 || response.status === 400) {
            navigate("/404");
            return;
          } else {
            throw new Error("Errore nel recupero dell'avventura");
          }
        }

        const datiEpisodio = await response.json();
        setEpisodio(datiEpisodio);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchEpisodio();
  }, [slugAvventura, slugEpisodio, navigate]);
  return (
    <section>
      {isLoading && <Loader />}
      {error && <Alert type="error">{error}</Alert>}
      {episodio && (
        <>
          <div className="flex flex-col gap-5 justify-between">
            <h2 className="titolo secondario">
              <span className="aside-blue">{episodio.numeroEpisodio}. </span>
              {episodio.titoloEpisodio}
            </h2>

            {isAuthenticated && (
              <div>
                <Link
                  to={`/avventure/${slugAvventura}/episodi/${slugEpisodio}/modifica-episodio`}
                >
                  <p>Modifica episodio</p>
                </Link>
                <CancellaEpisodio titoloEpisodio={episodio.titoloEpisodio} />
              </div>
            )}

            <img
              src={
                episodio.immagineEpisodio
                  ? backendAPI + episodio.immagineEpisodio
                  : "/assets/placeholder.jpg"
              }
              alt={episodio.titoloEpisodio}
              className="w-full rounded-md"
            />

            <div className="flex flex-col gap-5 items-start primario">
              <p>{episodio.riassuntoEpisodio}</p>
              <p>{episodio.descrizioneCompletaEpisodio}</p>
            </div>
            <a
              href={`${episodio.linkEpisodio}`}
              className="btn aside-blue underline"
            >
              Guarda episodio
            </a>
          </div>
        </>
      )}
    </section>
  );
}
