import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { GameProvider } from './context/GameContext'
import ScrollToTop from './components/ScrollToTop'
import LandingPage from './pages/LandingPage'
import IntroPage from './pages/IntroPage'
import TangramIntroPage from './pages/TangramIntroPage'
import ChemistryIntroPage from './pages/ChemistryIntroPage'
import LogoIntroPage from './pages/LogoIntroPage'
import TranslationIntroPage from './pages/TranslationIntroPage'
import CircuitIntroPage from './pages/CircuitIntroPage'
import PasswordIntroPage from './pages/PasswordIntroPage'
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
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/intro" element={<IntroPage />} />
        <Route path="/puzzle/a/intro" element={<TangramIntroPage />} />
        <Route path="/puzzle/n/intro" element={<ChemistryIntroPage />} />
        <Route path="/puzzle/d/intro" element={<LogoIntroPage />} />
        <Route path="/puzzle/r/intro" element={<TranslationIntroPage />} />
        <Route path="/puzzle/e/intro" element={<CircuitIntroPage />} />
        <Route path="/puzzle/w/intro" element={<PasswordIntroPage />} />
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
