import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [document, setDocument] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSignup() {
    const response = await fetch('http://localhost:3000/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, document, password })
    })
    const payload = await response.json()

    if (payload.accountId) {
      setMessage('success')
    } else if (response.status === 422) {
      setMessage(payload.message)
    }
  }

  return (
    <>
      <div>
        <input
          className="input-name"
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input-email"
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input-document"
          type="text"
          placeholder="document"
          value={document}
          onChange={(e) => setDocument(e.target.value)}
        />
        <input
          className="input-password"
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="button-signup" onClick={handleSignup}>
          Criar conta
        </button>
        {message && <span className="span-message">{message}</span>}
      </div>
    </>
  )
}

export default App
