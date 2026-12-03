import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { backendAPI } from "../../libs/vars";
import Loader from "../../components/ui/Loader";

export default function EpisodiPage() {
  const { slugAvventura } = useParams();

  const [episodi, setEpisodi] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchEpisodi() {
      setIsLoading(true);

      const responeEpisodi = await fetch(
        `${backendAPI}avventure/${slugAvventura}/episodi`,
      );
      const datiEpisodi = await responeEpisodi.json();
      setEpisodi(datiEpisodi);

      setIsLoading(false);
    }
    fetchEpisodi();
  }, [slugAvventura]);

  return (
    <section className="flex flex-col gap-5 mt-3">
      {isLoading && <Loader />}
      <h3 className="text-2xl secondario ">Episodi</h3>
      <ul className="flex flex-col gap-5 mt-3">
        {episodi.map((episodio) => (
          <li key={episodio.id}>
            <Link
              to={`/avventure/${slugAvventura}/episodi/${episodio.slugEpisodio}`}
            >
              <h3 className="text-2xl secondario">
                <span className="aside-blue">{episodio.numeroEpisodio}. </span>
                {episodio.titoloEpisodio}
              </h3>
            </Link>
            <p>{episodio.riassuntoEpisodio}</p>
          </li>
        ))}
      </ul>
      <Link
        to={`/avventure/${slugAvventura}/episodi/nuovo`}
        className="btn aside-blue underline"
      >
        Aggiungi episodio
      </Link>
    </section>
  );
}
