import Alert from "../components/ui/Alert";
import { useAuth0 } from "@auth0/auth0-react";

export default function AboutUsPage() {
  const { isAuthenticated } = useAuth0();

  return (
    <div className="flex flex-col items-center gap-5">
      {isAuthenticated && (
        <Alert>Accesso effettuato come Amministratore </Alert>
      )}
      <img
        src="../assets/placeholder.jpg"
        alt="immagine-di-gruppo"
        className="w-[80%] aspect-[16/5] rounded-md"
      />
      <div className="mb-[40px]">
        <h2 className="titolo secondario">Chi siamo</h2>
        <p className="testo">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum. Sed ut
          perspiciatis unde omnis iste natus error sit voluptatem accusantium
          doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo
          inventore veritatis et quasi architecto beatae vitae dicta sunt
          explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut
          odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
          voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum
          quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam
          eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat
          voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem
          ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
          consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate
          velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum
          fugiat quo voluptas nulla pariatur?
        </p>
      </div>
      <p>dettagli dei giocatori</p>
    </div>
  );
}
