import { modes } from "../planner/modes";
import { TrainFront } from "lucide-react";
const providers = [
  { name: "Rail Europe", mode: "train", base: 74, hours: 5, comfort: 91 },
  { name: "Skyscanner", mode: "flight", base: 52, hours: 2, comfort: 68 },
  { name: "Direct Ferries", mode: "boat", base: 86, hours: 9, comfort: 80 },
  { name: "Rentalcars.com", mode: "car", base: 115, hours: 7, comfort: 74 },
];
export const initialStops = ["Amsterdam", "Paris", "Barcelona"];
export const initialDate = (() => {
  const departureDate = new Date();
  departureDate.setDate(departureDate.getDate() + 30);
  return [
    departureDate.getFullYear(),
    String(departureDate.getMonth() + 1).padStart(2, "0"),
    String(departureDate.getDate()).padStart(2, "0"),
  ].join("-");
})();
export const iconFor = (mode) =>
  modes.find((travelMode) => travelMode.id === mode)?.icon || TrainFront;
export const duration = (hours) =>
  `${Math.floor(hours)}h ${String(Math.round((hours % 1) * 60)).padStart(2, "0")}m`;
export function createResults(stops, selected, date, flexibility) {
  const available = providers.filter((provider) =>
    selected.includes(provider.mode),
  );
  if (
    !available.length ||
    stops.some((stop) => !stop.trim()) ||
    stops.length < 2
  )
    return [];
  // Each provider is an independent sample adapter. A live adapter can return the same leg shape.
  const legs = stops.slice(0, -1).map((from, stopIndex) =>
    available.map((provider, providerIndex) => ({
      from,
      to: stops[stopIndex + 1],
      provider: provider.name,
      mode: provider.mode,
      price: provider.base + stopIndex * 17 + providerIndex * 3,
      hours: provider.hours + (stopIndex % 2) * 1.5,
      comfort: provider.comfort,
      departure: ["08:15", "10:40", "12:20", "09:00"][
        (providerIndex + stopIndex) % 4
      ],
    })),
  );
  return Array.from(
    { length: Math.min(5, available.length + 1) },
    (_, resultIndex) => {
      const segments = legs.map(
        (choices, stopIndex) =>
          choices[(resultIndex + stopIndex) % choices.length],
      );
      return {
        id: resultIndex,
        segments,
        price: segments.reduce((total, leg) => total + leg.price, 0),
        hours: segments.reduce((total, leg) => total + leg.hours, 0),
        comfort: Math.round(
          segments.reduce((total, leg) => total + leg.comfort, 0) /
            segments.length,
        ),
        date,
        flexibility,
      };
    },
  );
}
