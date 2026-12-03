import { useEffect, useState } from 'react'

type Genre = { id: number; slug: string; nameTr: string; scope: string; sortOrder: number }

export default function App() {
  const [genres, setGenres] = useState<Genre[]>([])   // state: like a field that re-renders the UI when changed

  useEffect(() => {                                    // runs once after first render
    fetch('/api/genres')
      .then(r => r.json())
      .then(setGenres)
  }, [])                                               // [] = only on mount

  return (
    <main>
      <h1>NeDinliyo</h1>
      <ul>
        {genres.map(g => <li key={g.id}>{g.nameTr}</li>)}
      </ul>
    </main>
  )
}