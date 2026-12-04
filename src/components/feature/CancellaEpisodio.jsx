import { useNavigate, useParams } from "react-router";
import { backendAPI } from "../../libs/vars";
import { toast } from "react-toastify";

export default function CancellaEpisodio({ titoloEpisodio }) {
  const { slugAvventura, slugEpisodio } = useParams();
  const navigate = useNavigate();

  const handleDelete = async (event) => {
    event.preventDefault();

    const hasAccepted = confirm("Sei sicuro di voler cancellare l'episodio?");

    if (!hasAccepted) return;

    const response = await fetch(
      `${backendAPI}avventure/${slugAvventura}/episodi/${slugEpisodio}`,
      {
        method: "DELETE",
      },
    );

    if (!response.ok) {
      toast.error(`Errore durante la cancellazione di "${titoloEpisodio}"`);
      return;
    }

    navigate(`/avventure/${slugAvventura}`);
    toast.success(`Episodio "${titoloEpisodio}" cancellato`);
  };

  return (
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger">Cancella episodio</button>
    </form>
  );
}
