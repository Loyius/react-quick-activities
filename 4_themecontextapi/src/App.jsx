// App.jsx
import './App.css'
import { ThemeProvider, useTheme } from './components/ThemeContext'
import Header from './components/Header'
import Context from './components/Context'

function ThemeApp() {
  const { theme } = useTheme()
  return (
    <div className={`app ${theme}`}>
      <Header />
      <Context />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <ThemeApp />
    </ThemeProvider>
  )
}

export default App
