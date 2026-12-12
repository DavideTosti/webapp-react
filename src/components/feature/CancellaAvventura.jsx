import { useNavigate, useParams } from "react-router";
import { backendAPI } from "../../libs/vars";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";

export default function CancellaAvventura({ titoloAvventura }) {
  const { slugAvventura } = useParams();
  const { getAccessTokenSilently } = useAuth0();
  const navigate = useNavigate();

  const handleDelete = async (event) => {
    event.preventDefault();

    const hasAccepted = confirm("Sei sicuro di voler cancellare l'avventura?");

    if (!hasAccepted) return;

    try {
      const token = await getAccessTokenSilently();

      const response = await fetch(`${backendAPI}avventure/${slugAvventura}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(titoloAvventura + " non trovata");
        } else if (response.status === 401) {
          throw new Error("Non hai i permessi per cancellare l'avventura");
        } else {
          throw new Error(
            "Errore durante la cancellazione di " + titoloAvventura,
          );
        }
      }

      navigate(`/avventure`);
      toast.success(`Avventura "${titoloAvventura}" cancellata`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger">Cancella avventura</button>
    </form>
  );
}
