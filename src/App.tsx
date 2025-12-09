import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { GameProvider } from './context/GameContext'
import LandingPage from './pages/LandingPage'
import PuzzleLayout from './components/PuzzleLayout'
import PuzzleOnePage from './pages/PuzzleOnePage'
import PuzzleTwoPage from './pages/PuzzleTwoPage'
import PuzzleThreePage from './pages/PuzzleThreePage'
import SuccessPage from './pages/SuccessPage'
import FailurePage from './pages/FailurePage'

const App = () => (
  <GameProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<PuzzleLayout />}>
          <Route path="/puzzle/1" element={<PuzzleThreePage />} />
          <Route path="/puzzle/2" element={<PuzzleTwoPage />} />
          <Route path="/puzzle/3" element={<PuzzleOnePage />} />
        </Route>
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/failure" element={<FailurePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </GameProvider>
)

export default App
