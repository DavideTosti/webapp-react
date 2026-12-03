import { useEffect } from "react";
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";
import Alert from "../../components/ui/Alert";

export default function SingolaAvventuraPage() {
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
          <div className="flex flex-row gap-5 justify-between mb-5 items-end">
            <h2 className="titolo secondario">{avventura.titoloAvventura}</h2>
            <div className="flex flex-row gap-5 items-end underline aside-blue">
              <p>{avventura.sistemaGioco}</p>
              <p>{avventura.status}</p>
            </div>
          </div>
          <img
            src="../assets/placeholder.jpg"
            alt="copertina avventura"
            className="w-full rounded-md"
          />
          <p className="pt-5">{avventura.descrizioneAvventura}</p>
          <h3 className="titolo secondario mt-5">Episodi</h3>
          <ul className="flex flex-col gap-5 mt-5">
            {avventura.episodi.map((episodio) => (
              <li key={episodio.id}>
                <Link
                  to={`/avventure/${slugAvventura}/episodi/${episodio.slugEpisodio}`}
                  className="text-2xl secondario "
                >
                  <span className="aside-blue">
                    {episodio.numeroEpisodio}.{" "}
                  </span>
                  {episodio.titoloEpisodio}
                </Link>
                <p>{episodio.riassuntoEpisodio}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
