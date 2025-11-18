import { useState } from 'react'
import './App.css'

  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Grapes",
    "Mango",
    "Strawberry"
  ]

  export default function App() {
    const [query, setQuery] = useState("")

    const filtered = items.filter(item =>
      item.toLocaleLowerCase().includes(query.toLocaleLowerCase())
    )
  
  return (
      <div style={{margin: "40px"}}>
        <h2>Live Search</h2>

        <input
        placeholder='Search...'
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{padding: "10px", width: "250px", marginBottom: "15px"}}
       />

       <ul>
        {filtered.map(item => (
          <li key={item}>{item}</li>
        ))}
       </ul>

       {filtered.length === 0 && <p>No result found.</p>}
      </div>
  )
}
