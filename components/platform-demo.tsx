"use client";

import { useMemo, useState } from "react";

type View = "pilot" | "flights" | "operations";
type FlightStatus = "Open" | "Planned" | "Review";
type OperationStatus = "Published" | "Draft" | "Review";

const sampleFlights: Array<{
  id: string;
  route: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  aircraft: string;
  duration: string;
  region: string;
  status: FlightStatus;
}> = [
  { id: "NSV 214", route: "AMS → CPH", from: "Amsterdam", to: "Copenhagen", departure: "09:10", arrival: "10:35", aircraft: "Airbus A320neo", duration: "1h 25m", region: "Short-haul", status: "Open" },
  { id: "NSV 328", route: "AMS → LIS", from: "Amsterdam", to: "Lisbon", departure: "11:40", arrival: "14:25", aircraft: "Airbus A321neo", duration: "2h 45m", region: "Medium-haul", status: "Open" },
  { id: "NSV 406", route: "AMS → LHR", from: "Amsterdam", to: "London", departure: "13:20", arrival: "14:05", aircraft: "Boeing 737-800", duration: "0h 45m", region: "Short-haul", status: "Planned" },
  { id: "NSV 512", route: "AMS → FCO", from: "Amsterdam", to: "Rome", departure: "15:05", arrival: "17:15", aircraft: "Airbus A320neo", duration: "2h 10m", region: "Medium-haul", status: "Review" },
];

const sampleOperations: Array<{ id: string; route: string; aircraft: string; pilot: string; status: OperationStatus }> = [
  { id: "NSV 214", route: "Amsterdam → Copenhagen", aircraft: "A320neo · PH-NVA", pilot: "Alex Morgan", status: "Published" },
  { id: "NSV 328", route: "Amsterdam → Lisbon", aircraft: "A321neo · PH-NVB", pilot: "Jamie Taylor", status: "Draft" },
  { id: "NSV 406", route: "Amsterdam → London", aircraft: "B737-800 · PH-NVC", pilot: "Sam Ellis", status: "Review" },
  { id: "NSV 512", route: "Amsterdam → Rome", aircraft: "A320neo · PH-NVD", pilot: "Riley Carter", status: "Published" },
];

const activity = [
  { id: "NSV 098", route: "London → Amsterdam", aircraft: "Boeing 737-800", result: "Flight report accepted" },
  { id: "NSV 083", route: "Amsterdam → Oslo", aircraft: "Airbus A320neo", result: "Flight report accepted" },
  { id: "NSV 071", route: "Copenhagen → Amsterdam", aircraft: "Airbus A321neo", result: "Flight report reviewed" },
];

export function PlatformDemo() {
  const [view, setView] = useState<View>("pilot");
  const [flightSearch, setFlightSearch] = useState("");
  const [region, setRegion] = useState("All sectors");
  const [selectedFlightId, setSelectedFlightId] = useState("NSV 214");
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [operationFilter, setOperationFilter] = useState("All statuses");
  const [flagged, setFlagged] = useState<string[]>([]);

  const filteredFlights = useMemo(() => {
    const query = flightSearch.trim().toLowerCase();
    return sampleFlights.filter((flight) => {
      const matchesQuery = !query || [flight.id, flight.route, flight.from, flight.to, flight.aircraft].some((value) => value.toLowerCase().includes(query));
      const matchesRegion = region === "All sectors" || flight.region === region;
      return matchesQuery && matchesRegion;
    });
  }, [flightSearch, region]);

  const selectedFlight = sampleFlights.find((flight) => flight.id === selectedFlightId) ?? sampleFlights[0];
  const filteredOperations = sampleOperations.filter((flight) => operationFilter === "All statuses" || flight.status === operationFilter);

  function toggleShortlist(id: string) {
    setShortlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleFlag(id: string) {
    setFlagged((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function resetDemo() {
    setView("pilot");
    setFlightSearch("");
    setRegion("All sectors");
    setSelectedFlightId("NSV 214");
    setShortlist([]);
    setOperationFilter("All statuses");
    setFlagged([]);
  }

  return (
    <div className="platform-demo">
      <div className="platform-demo__notice">
        <span className="platform-demo__notice-mark">DEMO</span>
        <div><strong>Isolated demonstration environment</strong><p>All airline names, pilot profiles, registrations, flight numbers and operational information below are illustrative. Nothing is booked, submitted or saved to a server.</p></div>
        <button type="button" className="platform-demo__reset" onClick={resetDemo}>Reset preview ↺</button>
      </div>

      <div className="platform-demo__frame">
        <header className="platform-demo__topbar">
          <div className="platform-demo__brand"><span className="platform-demo__brand-mark">N</span><span><strong>NORTHSTAR</strong><small>VIRTUAL AIRWAYS · SAMPLE PLATFORM</small></span></div>
          <div className="platform-demo__topbar-meta"><span className="platform-demo__connection"><i /> DEMO MODE</span><span className="platform-demo__avatar">AM</span></div>
        </header>

        <div className="platform-demo__workspace">
          <aside className="platform-demo__sidebar">
            <span className="platform-demo__side-label">WORKSPACE</span>
            <button type="button" className={view === "pilot" ? "is-active" : ""} onClick={() => setView("pilot")} aria-pressed={view === "pilot"}><span>◫</span> Pilot overview</button>
            <button type="button" className={view === "flights" ? "is-active" : ""} onClick={() => setView("flights")} aria-pressed={view === "flights"}><span>↗</span> Flight planner</button>
            <button type="button" className={view === "operations" ? "is-active" : ""} onClick={() => setView("operations")} aria-pressed={view === "operations"}><span>▤</span> Operations board</button>
            <div className="platform-demo__sidebar-note"><span className="mono">PREVIEW ACCOUNT</span><strong>Alex Morgan</strong><small>Sample pilot · ID NSV-204</small></div>
          </aside>

          <main className="platform-demo__main">
            {view === "pilot" && (
              <div className="platform-demo__view">
                <div className="platform-demo__view-heading"><div><span className="mono">PILOT DESK / OVERVIEW</span><h2>Welcome back, Alex.</h2><p>Your flying at a glance. This example dashboard uses sample activity only.</p></div><span className="platform-demo__sample-tag">SAMPLE PROFILE</span></div>
                <div className="platform-demo__stats">
                  <article><span>FLIGHT HOURS</span><strong>38.6</strong><small>Illustrative logbook total</small></article>
                  <article><span>COMPLETED FLIGHTS</span><strong>24</strong><small>Sample flight history</small></article>
                  <article><span>DESTINATIONS</span><strong>12</strong><small>Example network activity</small></article>
                </div>
                <div className="platform-demo__pilot-grid">
                  <section className="platform-demo__panel platform-demo__next-flight">
                    <div className="platform-demo__panel-heading"><div><span className="mono">NEXT SECTOR</span><h3>Ready for departure?</h3></div><span className="platform-demo__status">PLANNED</span></div>
                    <div className="platform-demo__route-large"><div><small>FROM</small><strong>AMS</strong><span>Amsterdam</span></div><i>→</i><div><small>TO</small><strong>CPH</strong><span>Copenhagen</span></div></div>
                    <div className="platform-demo__flight-meta"><span>NSV 214</span><span>Airbus A320neo</span><span>1h 25m</span></div>
                    <button type="button" className="button button--primary" onClick={() => setView("flights")}>Explore available flights <span aria-hidden="true">↗</span></button>
                  </section>
                  <section className="platform-demo__panel">
                    <div className="platform-demo__panel-heading"><div><span className="mono">PILOT PROFILE</span><h3>Progress snapshot</h3></div></div>
                    <div className="platform-demo__progress"><div><span>Next rank</span><strong>First Officer</strong></div><div className="platform-demo__progress-track"><span /></div><small>Example progression indicator · not linked to a real account</small></div>
                    <div className="platform-demo__profile-foot"><span>MEMBER SINCE</span><strong>Sample record</strong></div>
                  </section>
                </div>
                <section className="platform-demo__panel platform-demo__activity">
                  <div className="platform-demo__panel-heading"><div><span className="mono">RECENT ACTIVITY</span><h3>Latest flight reports</h3></div><span className="mono">EXAMPLE DATA</span></div>
                  {activity.map((item) => <div className="platform-demo__activity-row" key={item.id}><strong>{item.id}</strong><span>{item.route}</span><small>{item.aircraft}</small><em>{item.result}</em></div>)}
                </section>
              </div>
            )}

            {view === "flights" && (
              <div className="platform-demo__view">
                <div className="platform-demo__view-heading"><div><span className="mono">FLIGHT PLANNER / AVAILABILITY</span><h2>Find your next sector.</h2><p>Search and select a sample flight to see how a booking interface could be organised.</p></div><span className="platform-demo__sample-tag">SAMPLE SCHEDULE</span></div>
                <div className="platform-demo__filters">
                  <label><span>Search flights</span><input value={flightSearch} onChange={(event) => setFlightSearch(event.target.value)} placeholder="Flight number, city or airport…" /></label>
                  <label><span>Sector length</span><select value={region} onChange={(event) => setRegion(event.target.value)}><option>All sectors</option><option>Short-haul</option><option>Medium-haul</option></select></label>
                </div>
                <div className="platform-demo__flight-layout">
                  <div className="platform-demo__flight-list" aria-live="polite">
                    <div className="platform-demo__list-head"><span>{filteredFlights.length} SAMPLE FLIGHTS</span><span>DEPARTURE · LOCAL</span></div>
                    {filteredFlights.length ? filteredFlights.map((flight) => (
                      <article className={"platform-demo__flight-row" + (selectedFlightId === flight.id ? " is-selected" : "")} key={flight.id}>
                        <div className="platform-demo__flight-row-main"><strong>{flight.route}</strong><span>{flight.from} to {flight.to}</span><small>{flight.id} · {flight.aircraft}</small></div>
                        <div className="platform-demo__flight-row-time"><strong>{flight.departure}</strong><small>{flight.duration}</small></div>
                        <button type="button" onClick={() => setSelectedFlightId(flight.id)} aria-pressed={selectedFlightId === flight.id}>{selectedFlightId === flight.id ? "Selected" : "Select"}</button>
                      </article>
                    )) : <p className="platform-demo__empty">No example flights match that search. Try another city or sector length.</p>}
                  </div>
                  <aside className="platform-demo__selection">
                    <span className="mono">FLIGHT PREVIEW</span>
                    <h3>{selectedFlight.id}</h3>
                    <div className="platform-demo__selection-route"><strong>{selectedFlight.route.split(" → ")[0]}</strong><i /> <strong>{selectedFlight.route.split(" → ")[1]}</strong></div>
                    <p>{selectedFlight.from} to {selectedFlight.to}</p>
                    <dl><div><dt>Departure</dt><dd>{selectedFlight.departure}</dd></div><div><dt>Arrival</dt><dd>{selectedFlight.arrival}</dd></div><div><dt>Aircraft</dt><dd>{selectedFlight.aircraft}</dd></div><div><dt>Flight time</dt><dd>{selectedFlight.duration}</dd></div><div><dt>Status</dt><dd>{selectedFlight.status}</dd></div></dl>
                    <button type="button" className="button button--primary button--full" onClick={() => toggleShortlist(selectedFlight.id)}>{shortlist.includes(selectedFlight.id) ? "Remove from preview list" : "Add to preview list"}</button>
                    <small>{shortlist.includes(selectedFlight.id) ? "Added to this temporary browser preview." : "This only changes the local preview. It does not create a booking."}</small>
                  </aside>
                </div>
              </div>
            )}

            {view === "operations" && (
              <div className="platform-demo__view">
                <div className="platform-demo__view-heading"><div><span className="mono">OPERATIONS / DISPATCH</span><h2>Keep the day in view.</h2><p>A sample dispatch list showing how operational status and staff follow-up could be presented.</p></div><span className="platform-demo__sample-tag">EXAMPLE BOARD</span></div>
                <div className="platform-demo__ops-summary"><article><span>PUBLISHED</span><strong>2</strong></article><article><span>DRAFT</span><strong>1</strong></article><article><span>NEEDS REVIEW</span><strong>1</strong></article><article><span>FLAGGED BY YOU</span><strong>{flagged.length}</strong></article></div>
                <div className="platform-demo__ops-controls"><label htmlFor="operation-filter">Filter by status</label><select id="operation-filter" value={operationFilter} onChange={(event) => setOperationFilter(event.target.value)}><option>All statuses</option><option>Published</option><option>Draft</option><option>Review</option></select></div>
                <div className="platform-demo__ops-table-wrap">
                  <table className="platform-demo__ops-table">
                    <thead><tr><th>Flight</th><th>Route</th><th>Aircraft</th><th>Pilot</th><th>Status</th><th>Follow-up</th></tr></thead>
                    <tbody>
                      {filteredOperations.map((operation) => <tr key={operation.id}><td><strong>{operation.id}</strong></td><td>{operation.route}</td><td>{operation.aircraft}</td><td>{operation.pilot}</td><td><span className={"platform-demo__ops-status status-" + operation.status.toLowerCase()}>{operation.status}</span></td><td><button type="button" className="platform-demo__flag" onClick={() => toggleFlag(operation.id)} aria-pressed={flagged.includes(operation.id)}>{flagged.includes(operation.id) ? "Flagged ✓" : "Flag for review"}</button></td></tr>)}
                    </tbody>
                  </table>
                  {!filteredOperations.length && <p className="platform-demo__empty">No sample flights use this status.</p>}
                </div>
                <p className="platform-demo__ops-footnote">Follow-up flags are kept in this component's temporary state and disappear when the page is refreshed or the preview is reset.</p>
              </div>
            )}
          </main>
        </div>
        <footer className="platform-demo__footer"><span>VA WEB STUDIO / PLATFORM STUDY</span><span>NOT CONNECTED TO A LIVE AIRLINE SYSTEM</span></footer>
      </div>
    </div>
  );
}
