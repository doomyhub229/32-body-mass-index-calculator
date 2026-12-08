import './App.css'
import HeroSection from './sections/HeroSection'
import LimitationsSection from './sections/LimitationsSection'
import MeaningSection from './sections/MeaningSection'
import TipsSection from './sections/TipsSection'


function App() {
  return (
    <main className="main">
      <HeroSection />
      <MeaningSection />
      <TipsSection />
      <LimitationsSection />
    </main>
  )
}

export default App