'use client'
import { useState } from 'react'
import articles from './articles.json'
const topics = [
  ['Homeopati', 'Historia, tradition, materia medica och samtal.'],
  ['Kroppens samspel', 'Fysiologi, hormoner, nervsystem och stress.'],
  [
    'Djurens värld',
    'Observationer, beteende och individuella förutsättningar.',
  ],
  ['Perspektiv på hälsa', 'Reflektioner, frågor och nya infallsvinklar.'],
]
export function Library() {
  const [query, search] = useState('')
  const [topic, selectTopic] = useState('')
  const [level, selectLevel] = useState('')
  function reset() {
    search('')
    selectTopic('')
    selectLevel('')
  }
  const results = articles.filter(
    (a) =>
      a.category.startsWith(topic.toUpperCase()) &&
      a.category.endsWith(level.toUpperCase()) &&
      [a.title, a.description, a.category, a.body]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <h2>Vad är du nyfiken på?</h2>
      <div className="topics">
        {topics.map(([name, description]) => (
          <button
            key={name}
            aria-pressed={topic === name}
            onClick={() => {
              reset()
              selectTopic(name)
            }}
          >
            <strong>{name}</strong>
            {description}
          </button>
        ))}
      </div>
      <div className="filters">
        <label>
          Sök bland texterna
          <input
            type="search"
            placeholder="Sök på ett ämne eller ett ord"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label>
          Ämne
          <select value={topic} onChange={(e) => selectTopic(e.target.value)}>
            <option value="">Alla ämnen</option>
            {topics.map(([name]) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Nivå
          <select value={level} onChange={(e) => selectLevel(e.target.value)}>
            <option value="">Alla nivåer</option>
            <option>Introduktion</option>
            <option>Fördjupning</option>
          </select>
        </label>
        <button className="action" onClick={reset}>
          Visa alla texter
        </button>
      </div>
      <p role="status">
        {results.length} {results.length === 1 ? 'text' : 'texter'}
      </p>
      {results.map((a) => (
        <a key={a.href} className="row" href={a.href}>
          <div>
            <small>{a.category}</small>
            <h3>{a.title}</h3>
          </div>
          <span>{a.description}</span>
          <span>Läs texten</span>
        </a>
      ))}
    </>
  )
}
