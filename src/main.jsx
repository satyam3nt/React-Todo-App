import { StrictMode, useContext } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { TodoProvider } from './assets/contexts/contextProvider'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TodoProvider>
      <App/>
    </TodoProvider>
  </StrictMode>,
)
