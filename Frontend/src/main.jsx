import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import AppRouter from './router/AppRouter'
import './styles/main.scss'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppRouter />
  </BrowserRouter>,
)
