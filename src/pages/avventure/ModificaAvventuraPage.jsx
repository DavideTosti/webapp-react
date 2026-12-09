import { useParams } from "react-router";
import FormAvventura from "../../components/feature/FormAvventura";

export default function ModificaAvventuraPage() {
  const { slugAvventura } = useParams();

  return (
    <section>
      <h2 className="titolo secondario mb-5">
        Modifica Avventura: {slugAvventura}
      </h2>
      <FormAvventura avventuraDaAggiornare={slugAvventura} />
    </section>
  );
}
