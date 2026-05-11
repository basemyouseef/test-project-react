import { StrictMode } from 'react'
import './index.css'
import App from './App.jsx'
import ReactDom from 'react-dom/client'
ReactDom.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
