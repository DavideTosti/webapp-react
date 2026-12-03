import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";
import Alert from "../../components/ui/Alert";

export default function EpisodiPage() {
  const { slugAvventura } = useParams();

  const navigate = useNavigate();

  const [episodi, setEpisodi] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAvventura() {
      try {
        setIsLoading(true);

        const response = await fetch(
          `${backendAPI}avventure/${slugAvventura}/episodi`,
        );
        if (!response.ok) {
          if (response.status === 404 || response.status === 400) {
            navigate("/404");
            return;
          } else {
            throw new Error("Errore nel recupero dei dati");
          }
        }

        const listaEpisodi = await response.json();
        setEpisodi(listaEpisodi);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAvventura();
  }, [slugAvventura, navigate]);

  return (
    <div>
      {isLoading && <Loader />}
      {error && <Alert type="error">{error}</Alert>}
      <h3 className="titolo secondario mt-5">Episodi</h3>
      <ul className="flex flex-col gap-5 mt-5">
        {episodi.map((episodio) => (
          <li key={episodio.id}>
            <Link
              to={`/avventure/${slugAvventura}/episodi/${episodio.slugEpisodio}`}
              className="text-2xl secondario "
            >
              <span className="aside-blue">{episodio.numeroEpisodio}. </span>
              {episodio.titoloEpisodio}
            </Link>
            <p>{episodio.riassuntoEpisodio}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
