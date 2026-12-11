import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  return (
    <section className="flex flex-col gap-5">
      <h1 className="titolo secondario">Login Amministratore</h1>
      <p className="testo primario">
        Inserisci le tue credenziali per accedere al pannello di controllo
      </p>
      <button
        className="border-2 self-center rounded-lg px-4 py-2 text-xl w-fit hover:bg-[#fbb2cb] cursor-pointer"
        onClick={loginWithRedirect}
      >
        Accedi
      </button>
    </section>
  );
}
