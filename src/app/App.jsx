import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HowItWorks from "../components/layout/HowItWorks";
import Planner from "../features/planner/Planner";
import JourneyResults from "../features/journeys/JourneyResults";
import {
  createResults,
  initialDate,
  initialStops,
} from "../features/journeys/journeyData";
import "./App.css";
export default function App() {
  const [stops, setStops] = useState(initialStops);
  const [date, setDate] = useState(initialDate);
  const [flex, setFlex] = useState("± 3 days");
  const [travelers, setTravelers] = useState(1);
  const [selected, setSelected] = useState(["flight", "train", "boat", "car"]);
  const [sort, setSort] = useState("recommended");
  const [submitted, setSubmitted] = useState({
    stops: initialStops,
    selected: ["flight", "train", "boat", "car"],
    date: initialDate,
    flexibility: "± 3 days",
  });
  const [expanded, setExpanded] = useState(null);
  const [menu, setMenu] = useState(false);
  const { data: results = [] } = useQuery({
    queryKey: ["journeys", submitted],
    queryFn: async () =>
      createResults(
        submitted.stops,
        submitted.selected,
        submitted.date,
        submitted.flexibility,
      ),
  });
  const ordered = [...results].sort((a, b) =>
    sort === "cost"
      ? a.price - b.price
      : sort === "comfort"
        ? b.comfort - a.comfort
        : a.price - a.comfort * 1.2 - (b.price - b.comfort * 1.2),
  );
  const updateStop = (index, value) =>
    setStops(
      stops.map((stop, stopIndex) => (stopIndex === index ? value : stop)),
    );
  const submit = (event) => {
    event.preventDefault();
    setSubmitted({
      stops: [...stops],
      selected: [...selected],
      date,
      flexibility: flex,
    });
    setExpanded(null);
  };
  const dateLabel = date
    ? new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Any date";

  return (
    <div className="app">
      <Header menu={menu} setMenu={setMenu} />
      <main id="top">
        <Planner
          {...{
            stops,
            setStops,
            date,
            setDate,
            flex,
            setFlex,
            travelers,
            setTravelers,
            selected,
            setSelected,
            updateStop,
            submit,
          }}
        />
        <JourneyResults
          {...{
            ordered,
            sort,
            setSort,
            submitted,
            expanded,
            setExpanded,
            dateLabel,
            flex,
          }}
        />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
