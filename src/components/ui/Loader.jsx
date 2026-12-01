import { Loader2 } from "lucide-react";

export default function Loader() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Loader2 className="animate-spin text-[#C07D95]" size={100} />
      <p className="text-xl">Caricamento in corso. Attendere...</p>
    </div>
  );
}
