import { useParams } from "react-router";
import FormEpisodio from "../../components/feature/FormEpisodio";

export default function ModificaEpisodioPage() {
  const { slugAvventura, slugEpisodio } = useParams();

  return (
    <section>
      <h2 className="titolo secondario mb-5">
        Modifica Episodio: {slugEpisodio}
      </h2>
      <FormEpisodio episodioDaAggiornare={slugEpisodio} />
    </section>
  );
}
