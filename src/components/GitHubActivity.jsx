import { useEffect, useMemo, useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

// Public contributions data (scraped from the GitHub profile page) for the last year.
const API = `https://github-contributions-api.jogruber.de/v4/${profile.github}?y=last`;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Group days into week columns (Sunday first), padding the first week.
function toWeeks(days) {
  if (!days.length) return [];
  const pad = new Date(`${days[0].date}T00:00:00`).getDay();
  const cells = [...Array(pad).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export default function GitHubActivity() {
  const [state, setState] = useState({ status: "loading", total: 0, days: [] });
  const profileUrl = `https://github.com/${profile.github}`;

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then((data) =>
        setState({ status: "ready", total: data.total?.lastYear ?? 0, days: data.contributions ?? [] })
      )
      .catch((err) => {
        if (err.name !== "AbortError") setState({ status: "error", total: 0, days: [] });
      });
    return () => ctrl.abort();
  }, []);

  const weeks = useMemo(() => toWeeks(state.days), [state.days]);

  // Month label above the first week that starts in a new month.
  const monthLabels = useMemo(() => {
    let last = -1;
    return weeks.map((w) => {
      const first = w.find(Boolean);
      if (!first) return "";
      const m = new Date(`${first.date}T00:00:00`).getMonth();
      if (m === last) return "";
      last = m;
      return MONTHS[m];
    });
  }, [weeks]);

  return (
    <section id="github" className="section">
      <SectionHeader number="05" title="github" linkHref={profileUrl} linkLabel={`@${profile.github}`} />
      <Reveal>
        <div className="gh-card">
          {state.status === "error" ? (
            <p className="gh-summary">
              Couldn't load activity right now. See it on{" "}
              <a href={profileUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </p>
          ) : (
            <>
              <p className="gh-summary">
                {state.status === "loading" ? (
                  "Loading contributions…"
                ) : (
                  <>
                    <strong>{state.total.toLocaleString()}</strong> contributions in the last year
                  </>
                )}
              </p>
              <div className="gh-scroll">
                <div className={`gh-graph ${state.status === "loading" ? "is-loading" : ""}`}>
                  <div className="gh-months" aria-hidden="true">
                    {(state.status === "loading" ? Array(53).fill("") : monthLabels).map((m, i) => (
                      <span key={i}>{m}</span>
                    ))}
                  </div>
                  <div className="gh-weeks" role="img" aria-label={`${state.total} GitHub contributions in the last year`}>
                    {(state.status === "loading" ? Array(53).fill(Array(7).fill(null)) : weeks).map((w, wi) => (
                      <div className="gh-week" key={wi}>
                        {w.map((d, di) =>
                          d ? (
                            <span
                              key={d.date}
                              className={`gh-day gh-l${d.level}`}
                              title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                            />
                          ) : (
                            <span key={`e${di}`} className="gh-day gh-empty" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="gh-legend" aria-hidden="true">
                <span>less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <span key={l} className={`gh-day gh-l${l}`} />
                ))}
                <span>more</span>
              </div>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
