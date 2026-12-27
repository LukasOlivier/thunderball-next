"use client";

import { Fragment, useRef, useState } from "react";
import {
  byTime,
  fillKnockout,
  knockout,
  parseScore,
  scoreError,
  section,
  sections,
  standings,
  type Match,
} from "./tournament";
import "./scores.css";
import { findIssues } from "./checks";
import Config, { type Option } from "./Config";

type Values = Omit<Match, "key" | "id" | "slot">;
type Team = { id: string; name: string };
type Setter = (update: (all: Option[]) => Option[]) => void;

const columns: [keyof Values, string][] = [
  ["time", "Tijd"],
  ["team1", "Team 1"],
  ["score", "Score"],
  ["team2", "Team 2"],
  ["field", "Veld"],
];

const tabs: [string, (name: string) => boolean][] = [
  ["Poules", (name) => name.startsWith("Poule")],
  [
    "Knock-out",
    (name) => !name.startsWith("Poule") && !name.startsWith("Verliezers"),
  ],
  ["Verliezers", (name) => name.startsWith("Verliezers")],
  ["Configuratie", () => false],
];

async function send(method: string, url: string, body?: object) {
  const res = await fetch(url, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok)
    throw new Error(
      (await res.json().catch(() => null))?.errors?.[0]?.message ?? "",
    );
  return res.json();
}

const toData = (v: Partial<Values>) =>
  Object.fromEntries(
    Object.entries(v).map(([k, value]) => [
      k,
      k.startsWith("team") ? (value ? Number(value) : null) : value,
    ]),
  );

function move(from: HTMLElement, step: number) {
  const all = [
    ...document.querySelectorAll<HTMLElement>(
      `[data-column="${from.dataset.column}"]`,
    ),
  ];
  const next = all[all.indexOf(from) + step];
  if (next) next.focus();
  else from.blur();
}

export default function Scores({
  matches,
  teams: initial,
  poules: initialPoules,
  playFields: initialPlayFields,
}: {
  matches: Omit<Match, "key">[];
  teams: Team[];
  poules: Option[];
  playFields: Option[];
}) {
  const [poules, setPoules] = useState(initialPoules);
  const [playFields, setPlayFields] = useState(initialPlayFields);
  const [items, setItems] = useState<Match[]>(() =>
    matches.map((m) => ({ ...m, key: String(m.id) })),
  );
  const [teams, setTeams] = useState<Option[]>(initial);
  const [status, setStatus] = useState("");
  const [tab, setTab] = useState(0);
  const [focused, setFocused] = useState("");
  const current = useRef(items);
  const saved = useRef(new Map(items.map((m) => [m.key, m])));
  const queue = useRef(Promise.resolve());
  const count = useRef(0);

  const update = (next: Match[]) => {
    current.current = next;
    setItems(next);
  };
  const patch = (key: string, values: Partial<Match>) =>
    update(
      current.current.map((m) => (m.key === key ? { ...m, ...values } : m)),
    );

  const store = async (key: string) => {
    const match = current.current.find((m) => m.key === key);
    if (!match) return;
    const error = scoreError(match);
    if (error) throw new Error(error);
    const score = parseScore(match.score);
    const next = { ...match, score: score ? `${score[1]}-${score[2]}` : "" };
    const before = saved.current.get(key);
    if (!before && !next.slot && !next.time && !next.team1 && !next.team2)
      return;
    const changed = Object.fromEntries(
      columns
        .filter(([k]) => !before || next[k] !== before[k])
        .map(([k]) => [k, next[k]]),
    );
    if (before && !Object.keys(changed).length) return;
    const res = before
      ? await send("PATCH", `/api/matches/${before.id}`, toData(changed))
      : await send("POST", "/api/matches", {
          ...toData(Object.fromEntries(columns.map(([k]) => [k, next[k]]))),
          pool: next.pool,
          slot: next.slot,
        });
    const stored = { ...next, id: res.doc.id };
    saved.current.set(key, stored);
    patch(key, { id: stored.id, score: stored.score });
  };

  const run = (task: () => Promise<string | void>) => {
    queue.current = queue.current.then(async () => {
      try {
        setStatus("Opslaan…");
        const message = await task();
        setStatus(message || "Opgeslagen ✓");
      } catch (error) {
        setStatus(
          error instanceof Error && error.message
            ? error.message
            : "Niet opgeslagen",
        );
      }
    });
  };

  const save = (key: string) => run(() => store(key));

  const fill = (name: string) => {
    if (name.toLowerCase().endsWith("kwartfinale") && pouleList.length !== 4)
      return setStatus("Het knock-outschema werkt enkel met 4 poules");
    if (!window.confirm(`${name} aanmaken en invullen?`)) return;
    run(async () => {
      const existing = current.current;
      const size = knockout.find(([stage]) => stage === name)?.[1] ?? 0;
      const have = existing.filter((m) => section(m.pool) === name).length;
      const added = Array.from(
        { length: Math.max(0, size - have) },
        (_, i) => ({
          key: `new-${count.current++}`,
          slot: have + i + 1,
          pool: name,
          time: "",
          field: "",
          score: "",
          team1: "",
          team2: "",
        }),
      );
      const before: Match[] = [...existing, ...added];
      const filled = fillKnockout(before).map((m, i) =>
        section(m.pool) === name ? m : before[i],
      );
      const changed = filled.filter(
        (m, i) =>
          i >= existing.length ||
          m.team1 !== before[i].team1 ||
          m.team2 !== before[i].team2,
      );
      update(filled);
      for (const m of changed) await store(m.key);
      return changed.length
        ? `${name} ingevuld ✓`
        : `Niets te wijzigen in ${name}: de vorige ronde is nog niet beslist of alles staat al ingevuld`;
    });
  };

  const remove = (key: string) => {
    if (!window.confirm("Deze wedstrijd verwijderen?")) return;
    run(async () => {
      const before = saved.current.get(key);
      if (before) await send("DELETE", `/api/matches/${before.id}`);
      update(current.current.filter((m) => m.key !== key));
    });
  };

  const addMatch = (pool: string) =>
    update([
      ...current.current,
      {
        key: `new-${count.current++}`,
        time: "",
        pool,
        team1: "",
        team2: "",
        score: "",
        field: "",
      },
    ]);

  const merge = (
    configured: Option[],
    key: "pool" | "field",
    filter: (name: string) => boolean,
  ) => {
    const known = new Set(configured.map((c) => c.name));
    const used = [
      ...new Set(items.map((m) => (key === "pool" ? section(m.pool) : m[key]))),
    ].filter((n) => n && filter(n) && !known.has(n));
    return [...configured, ...used.map((name): Option => ({ name }))].sort(
      (x, y) => x.name.localeCompare(y.name, "nl", { numeric: true }),
    );
  };
  const pouleList = merge(poules, "pool", (name) => name.startsWith("Poule"));
  const venueList = merge(playFields, "field", () => true);
  const pouleNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find(
    (n) => !pouleList.some((p) => p.name === `Poule ${n}`),
  );

  const create = (collection: string, name: string, set: Setter) =>
    run(async () => {
      const { doc } = await send("POST", `/api/${collection}`, { name });
      set((all) => [...all, { id: String(doc.id), name }]);
    });

  const destroy = (collection: string, item: Option, set: Setter) => {
    if (!window.confirm(`${item.name} verwijderen?`)) return;
    run(async () => {
      await send("DELETE", `/api/${collection}/${item.id}`);
      set((all) => all.filter((o) => o.id !== item.id));
    });
  };

  const renameTeam = (item: Option, name: string) =>
    run(async () => {
      await send("PATCH", `/api/teams/${item.id}`, { name });
      setTeams((all) =>
        all.map((t) => (t.id === item.id ? { id: t.id, name } : t)),
      );
    });

  const issues = findIssues(items, teams);
  const flagged = new Set(issues.flatMap((i) => i.keys));
  const names =
    tab === 0
      ? pouleList.map((p) => p.name)
      : tab === 3
        ? []
        : sections.filter(
            (name) => !name.startsWith("Poule") && tabs[tab][1](name),
          );

  return (
    <div className="ws">
      <div className="ws-bar">
        <div className="ws-tabs">
          {tabs.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="ws-status" role="status">
          {status}
        </span>
      </div>
      <details
        className={`ws-card ws-issues${issues.length ? " ws-has-issues" : ""}`}
      >
        <summary>
          {issues.length
            ? `${issues.length} aandachtspunten in het schema`
            : "Geen problemen gevonden ✓"}
        </summary>
        <ul className="ws-list">
          {issues.map((issue, i) => (
            <li key={i}>{issue.message}</li>
          ))}
        </ul>
      </details>
      {tab === 3 && (
        <div className="ws-grid">
          <Config
            title="Ploegen"
            items={teams}
            used={(t) =>
              items.some((m) => m.team1 === t.id || m.team2 === t.id)
            }
            onAdd={(name) => create("teams", name, setTeams)}
            onRemove={(t) => destroy("teams", t, setTeams)}
            onRename={renameTeam}
          />
          <Config
            title="Velden"
            items={venueList}
            used={(v) => items.some((m) => m.field === v.name)}
            onAdd={(name) => create("playFields", name, setPlayFields)}
            onRemove={(v) => destroy("playFields", v, setPlayFields)}
          />
          <Config
            title="Poules"
            items={pouleList}
            used={(p) => items.some((m) => section(m.pool) === p.name)}
            nextName={`Poule ${pouleNumber}`}
            onAdd={(name) => create("poules", name, setPoules)}
            onRemove={(p) => destroy("poules", p, setPoules)}
          />
        </div>
      )}
      <div className="ws-grid">
        {names.map((name) => {
          const rows = items.filter((m) => section(m.pool) === name);
          const ordered = rows
            .filter((m) => saved.current.has(m.key))
            .sort((a, b) =>
              byTime(saved.current.get(a.key)!, saved.current.get(b.key)!),
            )
            .concat(rows.filter((m) => !saved.current.has(m.key)));
          return (
            <section key={name} className="ws-card">
              <header>
                <h3>{name}</h3>
                <span>
                  {rows.filter((m) => m.score).length}/{rows.length} gespeeld
                </span>
                {knockout.some(([stage]) => stage === name) && (
                  <button
                    type="button"
                    className="ws-button ws-primary"
                    onClick={() => fill(name)}
                  >
                    Invullen
                  </button>
                )}
              </header>
              <div className="ws-scroll">
                <table className="ws-matches">
                  <thead>
                    <tr>
                      {columns.map(([key, label]) => (
                        <th key={key} className={`ws-${key}`}>
                          {label}
                        </th>
                      ))}
                      <th className="ws-remove" />
                    </tr>
                  </thead>
                  <tbody>
                    {ordered.map((m) => {
                      const error = focused === m.key ? "" : scoreError(m);
                      const draw =
                        !name.startsWith("Poule") &&
                        parseScore(m.score)?.[1] === parseScore(m.score)?.[2] &&
                        !!parseScore(m.score);
                      return (
                        <Fragment key={m.key}>
                          <tr
                            className={flagged.has(m.key) ? "ws-flagged" : ""}
                            onFocus={() => setFocused(m.key)}
                            onBlur={() => setFocused("")}
                          >
                            {columns.map(([key]) => {
                              const shared = {
                                "data-column": key,
                                "aria-label": key,
                                value: m[key],
                                onBlur: () => save(m.key),
                                "aria-invalid": key === "score" && !!error,
                              };
                              return (
                                <td key={key} className={`ws-${key}`}>
                                  {key === "field" ? (
                                    <select
                                      {...shared}
                                      onChange={(e) =>
                                        patch(m.key, { field: e.target.value })
                                      }
                                    >
                                      <option value="" />
                                      {venueList.map((v) => (
                                        <option key={v.name}>{v.name}</option>
                                      ))}
                                    </select>
                                  ) : key.startsWith("team") ? (
                                    <select
                                      {...shared}
                                      onChange={(e) =>
                                        patch(m.key, { [key]: e.target.value })
                                      }
                                    >
                                      <option value="">Nog niet bekend</option>
                                      {teams.map((t) => (
                                        <option key={t.id} value={t.id}>
                                          {t.name}
                                        </option>
                                      ))}
                                    </select>
                                  ) : (
                                    <input
                                      {...shared}
                                      placeholder={key === "score" ? "–" : ""}
                                      onFocus={(e) => e.target.select()}
                                      onChange={(e) =>
                                        patch(m.key, {
                                          [key]:
                                            key === "score"
                                              ? e.target.value
                                                  .replace(/[^\d-]/g, "")
                                                  .slice(0, 5)
                                              : e.target.value,
                                        })
                                      }
                                      onKeyDown={(e) => {
                                        if (
                                          e.key === "Enter" ||
                                          e.key === "ArrowDown"
                                        )
                                          move(e.currentTarget, 1);
                                        if (e.key === "ArrowUp")
                                          move(e.currentTarget, -1);
                                      }}
                                    />
                                  )}
                                </td>
                              );
                            })}
                            <td className="ws-remove">
                              <button
                                type="button"
                                aria-label="Verwijderen"
                                onClick={() => remove(m.key)}
                              >
                                ×
                              </button>
                            </td>
                          </tr>
                          {(error || draw) && (
                            <tr className={error ? "ws-error" : "ws-warning"}>
                              <td colSpan={columns.length + 1}>
                                {error || "Gelijkspel: kies zelf wie doorgaat"}
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <button
                type="button"
                className="ws-add"
                disabled={
                  rows.length >=
                  (knockout.find(([stage]) => stage === name)?.[1] ?? Infinity)
                }
                onClick={() => addMatch(name)}
              >
                + Wedstrijd
              </button>
              {name.startsWith("Poule") && (
                <table className="ws-standings">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Ploeg</th>
                      <th>+/-</th>
                      <th>Ptn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standings(rows).map((r, i) => (
                      <tr key={r.team} className={i < 2 ? "ws-top" : ""}>
                        <td>{i + 1}</td>
                        <td>{teams.find((t) => t.id === r.team)?.name}</td>
                        <td>
                          {r.difference > 0 ? `+${r.difference}` : r.difference}
                        </td>
                        <td>
                          <strong>{r.points}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
