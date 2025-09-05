import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import SolutionSection from './components/SolutionSection'
import AuthoritySection from './components/AuthoritySection'
import FinalCTASection from './components/FinalCTASection'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <AuthoritySection />
      <FinalCTASection />
    </main>
  )
}
