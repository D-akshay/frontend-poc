import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <main>
        <h1>React App Ready</h1>
        <p>This repository is now configured as a React application using Vite.</p>
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
