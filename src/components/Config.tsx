'use client'

import { useState } from 'react'

export type Option = { id?: string; name: string }

type Props = {
  title: string
  items: Option[]
  used: (item: Option) => boolean
  onAdd: (name: string) => void
  onRemove: (item: Option) => void
  onRename?: (item: Option, name: string) => void
  nextName?: string
}

export default function Config({ title, items, used, onAdd, onRemove, onRename, nextName }: Props) {
  const [name, setName] = useState('')

  const add = () => {
    const value = nextName ?? name.trim()
    if (!value) return
    onAdd(value)
    setName('')
  }

  return (
    <section className="ws-card">
      <header>
        <h3>{title}</h3>
        <span>{items.length}</span>
      </header>
      <ul className="ws-list">
        {items.map((item) => (
          <li key={item.id ?? item.name}>
            {onRename ? (
              <input
                aria-label={title}
                defaultValue={item.name}
                onBlur={(e) => {
                  const value = e.target.value.trim()
                  if (value && value !== item.name) onRename(item, value)
                }}
              />
            ) : (
              <span>{item.name}</span>
            )}
            {used(item) ? (
              <small>in gebruik</small>
            ) : (
              item.id && (
                <button type="button" className="ws-button" onClick={() => onRemove(item)}>
                  Verwijderen
                </button>
              )
            )}
          </li>
        ))}
      </ul>
      <div className="ws-new">
        {!nextName && (
          <input
            aria-label={`Nieuw: ${title}`}
            placeholder="Naam"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
        )}
        <button type="button" className="ws-button ws-primary" onClick={add}>
          {nextName ? `+ ${nextName}` : 'Toevoegen'}
        </button>
      </div>
    </section>
  )
}
