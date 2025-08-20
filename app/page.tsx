'use client';
import { AdviceCard } from "../components/AdviceCard";
import { Telemetry } from "../components/Telemetry";
import { logTelemetryEvent } from "../lib/telemetry";
import { useEffect } from "react";
/*import * as TelemetryModule from "../components/Telemetry";
console.log(TelemetryModule);*/

export default function Home() {
  useEffect(() => {
    logTelemetryEvent("plot_created", { lat: 45.4215, lng: -75.6972 });
  }, []);
  
  return (
    <main className="min-h-screen p-6 bg-white flex items-center justify-center">
      <Telemetry />
      <AdviceCard et0={60} rainfall={5} forecastRain={10} />
    </main>
  );
}
