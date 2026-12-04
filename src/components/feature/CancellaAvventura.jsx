import { useNavigate, useParams } from "react-router";
import { backendAPI } from "../../libs/vars";
import { toast } from "react-toastify";

export default function CancellaAvventura({ titoloAvventura }) {
  const { slugAvventura } = useParams();
  const navigate = useNavigate();

  const handleDelete = async (event) => {
    event.preventDefault();

    const hasAccepted = confirm("Sei sicuro di voler cancellare l'avventura?");

    if (!hasAccepted) return;

    const response = await fetch(`${backendAPI}avventure/${slugAvventura}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      toast.error(`Errore durante la cancellazione di "${titoloAvventura}"`);
      return;
    }

    navigate(`/avventure`);
    toast.success(`Avventura "${titoloAvventura}" cancellata`);
  };

  return (
    <form onSubmit={handleDelete}>
      <button className="btn btn-danger">Cancella avventura</button>
    </form>
  );
}
