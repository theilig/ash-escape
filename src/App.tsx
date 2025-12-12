import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { GameProvider } from './context/GameContext'
import LandingPage from './pages/LandingPage'
import PuzzleLayout from './components/PuzzleLayout'
import PuzzleOnePage from './pages/PuzzleOnePage'
import PuzzleTwoPage from './pages/PuzzleTwoPage'
import PuzzleThreePage from './pages/PuzzleThreePage'
import PuzzleFourPage from './pages/PuzzleFourPage'
import PuzzleFivePage from './pages/PuzzleFivePage'
import PuzzleSixPage from './pages/PuzzleSixPage'
import PuzzleSevenPage from './pages/PuzzleSevenPage'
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
          <Route path="/puzzle/1" element={<PuzzleOnePage />} />
          <Route path="/puzzle/2" element={<PuzzleTwoPage />} />
          <Route path="/puzzle/3" element={<PuzzleThreePage />} />
          <Route path="/puzzle/4" element={<PuzzleFourPage />} />
          <Route path="/puzzle/5" element={<PuzzleFivePage />} />
          <Route path="/puzzle/6" element={<PuzzleSixPage />} />
          <Route path="/puzzle/7" element={<PuzzleSevenPage />} />
        </Route>
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/failure" element={<FailurePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </GameProvider>
)

export default App
