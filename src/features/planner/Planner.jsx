import React from "react";
import {
  ArrowRight,
  Plus,
  Minus,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  MapPin,
  X,
  Check,
  Compass,
  CalendarDays,
  UsersRound,
} from "lucide-react";
import { modes } from "./modes";
import "./Planner.css";
export default function Planner({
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
}) {
  return (
    <section className="hero" id="explore">
      <div className="hero-top">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} /> A LITTLE MORE JOURNEY, A LOT MORE JOY
          </div>
          <h1>
            Make more of <em>the way.</em>
          </h1>
          <p>
            More places, more possibilities. Find a multi-city journey that
            feels just right.
          </p>
        </div>
        <div className="hero-note">
          <span className="note-icon">
            <Compass size={20} />
          </span>
          <div>
            <strong>Your trip, your way</strong>
            <small>Let's find the good route.</small>
          </div>
        </div>
      </div>
      <form className="planner" onSubmit={submit}>
        <div className="planner-title">
          <div>
            <span className="step">01</span>
            <strong>Where to?</strong>
            <span className="planner-sub">Add the places on your list</span>
          </div>
          <span className="multi-label">
            <MapPin size={14} /> MULTI-CITY TRIP
          </span>
        </div>
        <div className="stops">
          {stops.map((stop, i) => (
            <React.Fragment key={i}>
              <div className="stop-field">
                <span className={"stop-dot " + (i === 0 ? "filled" : "")}>
                  {i === stops.length - 1 ? <MapPin size={14} /> : null}
                </span>
                <label>
                  {i === 0
                    ? "STARTING FROM"
                    : i === stops.length - 1
                      ? "FINAL DESTINATION"
                      : `STOP ${i}`}
                  <input
                    aria-label={i === 0 ? "Starting city" : `Destination ${i}`}
                    value={stop}
                    onChange={(e) => updateStop(i, e.target.value)}
                    placeholder="Enter a city"
                    required
                  />
                </label>
                {stops.length > 2 && i > 0 && (
                  <button
                    type="button"
                    className="remove"
                    aria-label={`Remove ${stop}`}
                    onClick={() => setStops(stops.filter((_, n) => n !== i))}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
              {i < stops.length - 1 && (
                <span className="stop-arrow">
                  <ArrowRight size={16} />
                </span>
              )}
            </React.Fragment>
          ))}
          <button
            type="button"
            className="add-stop"
            onClick={() => setStops([...stops, ""])}
          >
            <Plus size={17} /> Add stop
          </button>
        </div>
        <div className="planner-bottom">
          <div className="control date-control">
            <CalendarDays size={19} />
            <label>
              DEPARTURE DATE
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>
          </div>
          <div className="control">
            <SlidersHorizontal size={19} />
            <label>
              DATE FLEXIBILITY
              <select value={flex} onChange={(e) => setFlex(e.target.value)}>
                <option>Exact date</option>
                <option>± 1 day</option>
                <option>± 3 days</option>
                <option>± 7 days</option>
              </select>
            </label>
            <ChevronDown size={14} />
          </div>
          <div className="control travelers">
            <UsersRound size={19} />
            <label>
              TRAVELERS
              <span>
                {travelers} {travelers === 1 ? "traveler" : "travelers"}
              </span>
            </label>
            <div className="counter">
              <button
                type="button"
                aria-label="Remove traveler"
                onClick={() => setTravelers(Math.max(1, travelers - 1))}
              >
                <Minus size={13} />
              </button>
              <button
                type="button"
                aria-label="Add traveler"
                onClick={() => setTravelers(Math.min(9, travelers + 1))}
              >
                <Plus size={13} />
              </button>
            </div>
          </div>
          <button className="search-button" type="submit">
            <Search size={18} /> Find my journey
          </button>
        </div>
        <div className="transport">
          <span>INCLUDE IN MY SEARCH</span>
          {modes.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              className={"mode " + (selected.includes(id) ? "selected" : "")}
              onClick={() =>
                setSelected(
                  selected.includes(id)
                    ? selected.filter((x) => x !== id)
                    : [...selected, id],
                )
              }
            >
              <Icon size={16} />
              {label}
              {selected.includes(id) && <Check size={13} />}
            </button>
          ))}
          <span className="transport-hint">
            Mix and match your favorite ways to travel
          </span>
        </div>
      </form>
    </section>
  );
}
