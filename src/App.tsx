import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { GameProvider } from './context/GameContext'
import LandingPage from './pages/LandingPage'
import PuzzleLayout from './components/PuzzleLayout'
import TangramPage from './pages/TangramPage'
import ChemistryPage from './pages/ChemistryPage'
import LogoPage from './pages/LogoPage'
import TranslationPage from './pages/TranslationPage'
import CircuitPage from './pages/CircuitPage'
import PasswordPage from './pages/PasswordPage'
import SuccessPage from './pages/SuccessPage'
import FailurePage from './pages/FailurePage'
import TestPage from './pages/TestPage'

const App = () => (
  <GameProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/test" element={<TestPage />} />
        <Route element={<PuzzleLayout />}>
          <Route path="/puzzle/a" element={<TangramPage />} />
          <Route path="/puzzle/n" element={<ChemistryPage />} />
          <Route path="/puzzle/d" element={<LogoPage />} />
          <Route path="/puzzle/r" element={<TranslationPage />} />
          <Route path="/puzzle/e" element={<CircuitPage />} />
          <Route path="/puzzle/w" element={<PasswordPage />} />
        </Route>
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/failure" element={<FailurePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </GameProvider>
)

export default App
