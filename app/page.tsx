import { AdviceCard } from "../components/AdviceCard";

export default function Home() {
  return (
    <main className="min-h-screen p-6 bg-white flex items-center justify-center">
      <AdviceCard et0={60} rainfall={5} forecastRain={10} />
    </main>
  );
}
