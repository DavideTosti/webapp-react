import { useNavigate, useParams } from "react-router";
import { backendAPI } from "../../libs/vars";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";

export default function CancellaEpisodio({ titoloEpisodio }) {
  const { slugAvventura, slugEpisodio } = useParams();
  const { getAccessTokenSilently } = useAuth0();

  const navigate = useNavigate();

  const handleDelete = async (event) => {
    event.preventDefault();

    const hasAccepted = confirm("Sei sicuro di voler cancellare l'episodio?");

    if (!hasAccepted) return;

    try {
      const token = await getAccessTokenSilently();

      const response = await fetch(
        `${backendAPI}avventure/${slugAvventura}/episodi/${slugEpisodio}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(titoloEpisodio + " non trovato");
        } else if (response.status === 401) {
          throw new Error("Non hai i permessi per cancellare l'episodio");
        } else {
          throw new Error(
            "Errore durante la cancellazione di " + titoloEpisodio,
          );
        }
      }

      navigate(`/avventure/${slugAvventura}`);
      toast.success(`Episodio "${titoloEpisodio}" cancellato`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger">Cancella episodio</button>
    </form>
  );
}
