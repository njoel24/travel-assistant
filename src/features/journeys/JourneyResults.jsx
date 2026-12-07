import React from "react";
import {
  ArrowLeftRight,
  SlidersHorizontal,
  ChevronDown,
  Clock3,
  Sparkles,
  Compass,
  CalendarDays,
  Leaf,
} from "lucide-react";
import { iconFor, duration } from "./journeyData";
import "./JourneyResults.css";
export default function JourneyResults({
  ordered,
  sort,
  setSort,
  submitted,
  expanded,
  setExpanded,
  dateLabel,
  flex,
}) {
  return (
    <section className="results-section">
      <div className="results-heading">
        <div>
          <div className="eyebrow dark">THE POSSIBILITIES</div>
          <h2>
            Journeys worth taking<span>.</span>
          </h2>
          <p>We brought the options together. You pick the adventure.</p>
        </div>
        <div className="sort">
          <SlidersHorizontal size={16} />
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="cost">Lowest cost</option>
            <option value="comfort">Most comfort</option>
          </select>
          <ChevronDown size={14} />
        </div>
      </div>
      <div className="results-layout">
        <div className="results-main">
          <div className="result-meta">
            <div>
              <strong>{ordered.length} sample journeys</strong>
              <span> · {submitted.stops.join(" → ")}</span>
            </div>
            <span>Prices per person</span>
          </div>
          {ordered.length === 0 ? (
            <div className="empty">
              <Compass size={30} />
              <h3>No journeys to show</h3>
              <p>
                Add at least two cities and select a travel mode, then search
                again.
              </p>
            </div>
          ) : (
            ordered.map((trip, index) => (
              <article className="result-card" key={trip.id}>
                <div className="card-top">
                  <div className="badges">
                    {index === 0 && (
                      <span className="badge">
                        <Sparkles size={13} />{" "}
                        {sort === "cost"
                          ? "LOWEST COST"
                          : sort === "comfort"
                            ? "MOST COMFORT"
                            : "OUR PICK"}
                      </span>
                    )}
                    <span className="sample">SAMPLE ITINERARY</span>
                  </div>
                  <span className="comfort">
                    <span>✦</span> {trip.comfort}% comfort score
                  </span>
                </div>
                <div className="journey">
                  <div className="journey-route">
                    <div className="route-line">
                      {trip.segments.map((leg, i) => {
                        const Icon = iconFor(leg.mode);
                        return (
                          <React.Fragment key={i}>
                            <span className="city-dot" />
                            <span className="route-dash" />
                            <span className="route-icon">
                              <Icon size={16} />
                            </span>
                            <span className="route-dash" />
                          </React.Fragment>
                        );
                      })}
                      <span className="city-dot end" />
                    </div>
                    <div className="city-labels">
                      {[
                        trip.segments[0].from,
                        ...trip.segments.map((l) => l.to),
                      ].map((s, i) => (
                        <strong key={i}>{s}</strong>
                      ))}
                    </div>
                    <div className="route-details">
                      <span>
                        <Clock3 size={15} /> {duration(trip.hours)} travel time
                      </span>
                      <span>·</span>
                      <span>{trip.segments.length} legs</span>
                      <span>·</span>
                      <span>
                        {[
                          ...new Set(trip.segments.map((l) => l.provider)),
                        ].join(" + ")}
                      </span>
                    </div>
                  </div>
                  <div className="price">
                    <small>FROM</small>
                    <div>
                      €{trip.price}
                      <span> / person</span>
                    </div>
                    <button
                      onClick={() =>
                        setExpanded(expanded === trip.id ? null : trip.id)
                      }
                    >
                      {expanded === trip.id ? "Hide details" : "View journey"}{" "}
                      <ChevronDown size={15} />
                    </button>
                  </div>
                </div>
                {expanded === trip.id && (
                  <div className="expanded">
                    <div className="expanded-heading">
                      Your journey breakdown{" "}
                      <span>Illustrative times and prices</span>
                    </div>
                    {trip.segments.map((leg, i) => {
                      const Icon = iconFor(leg.mode);
                      return (
                        <div className="leg" key={i}>
                          <span className="leg-icon">
                            <Icon size={17} />
                          </span>
                          <div>
                            <strong>
                              {leg.from} to {leg.to}
                            </strong>
                            <small>
                              {leg.provider} · Departs {leg.departure} ·{" "}
                              {duration(leg.hours)}
                            </small>
                          </div>
                          <b>€{leg.price}</b>
                        </div>
                      );
                    })}
                    <p>
                      Sample data only. Availability, schedules and booking are
                      not yet connected.
                    </p>
                  </div>
                )}
              </article>
            ))
          )}
        </div>
        <aside>
          <div className="side-card">
            <div className="side-icon">
              <Sparkles size={19} />
            </div>
            <h3>
              A little flexibility
              <br />
              goes a long way.
            </h3>
            <p>
              Being open to different days and ways to travel can uncover a
              better journey.
            </p>
            <div className="side-divider" />
            <div className="side-row">
              <CalendarDays size={17} />
              <div>
                <strong>Your date window</strong>
                <small>
                  {dateLabel} · {flex}
                </small>
              </div>
            </div>
            <div className="side-row">
              <ArrowLeftRight size={17} />
              <div>
                <strong>More ways to get there</strong>
                <small>Compare across transport types</small>
              </div>
            </div>
          </div>
          <div className="provider-note">
            <span className="provider-symbol">
              <Leaf size={17} />
            </span>
            <div>
              <strong>One search, more possibilities</strong>
              <p>
                Designed to bring options from multiple providers into one view.
              </p>
              <span>USING SAMPLE PROVIDER DATA</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
