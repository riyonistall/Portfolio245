import { Marquee } from "@/components/ui/Marquee";
import { clients } from "@/data";

export function Clients() {
  return (
    <section
      aria-label="Selected clients"
      className="border-y border-ink/10 bg-canvas py-6"
    >
      <Marquee items={clients} />
    </section>
  );
}
