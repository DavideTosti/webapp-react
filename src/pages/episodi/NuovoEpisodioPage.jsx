import FormEpisodio from "../../components/feature/FormEpisodio";

export default function NuovoEpisodioPage() {
  return (
    <section className="flex flex-col items-start w-full">
      <h2 className="titolo secondario mb-5">Nuovo Episodio</h2>
      <FormEpisodio />
    </section>
  );
}
