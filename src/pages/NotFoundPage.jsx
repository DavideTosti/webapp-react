import { Frown } from "lucide-react";
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="flex flex-col items-center gap-5">
      <Frown className="w-48 h-48" />
      <h2 className="text-3xl font-bold text-[#FBB2CB]">
        404 - Pagina non trovata
      </h2>
      <p>
        Le nostre avventure hanno molte vie. Sfortunatamente sembra tu sia
        capitato in un vicolo cieco.
      </p>
      <p>Ti suggeriamo di tornare su un percorso seganto sulle mappe.</p>
    </section>
  );
}
