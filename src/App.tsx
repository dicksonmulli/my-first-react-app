import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import TodosPage from './pages/TodosPage'
import AboutPage from './pages/AboutPage'
import Navbar from './components/navbar/Navbar'

function App() {
  
  const name = "John Doe"
  const age = 30
  const [count, setCount] = useState(age)

  return (
    // <>
    //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Learning: Vite + React</h1>
    //   <div className="card">
    //     <><p>Hi {name} 👋</p>
    //     <p>Your age is {age}. Click the button below to increase your age by 1.</p></>
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //   </div>
      
    //   <p className="read-the-docs">
    //     lick on the Vite and React logos to learn more
    //   </p>
    // </>
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
