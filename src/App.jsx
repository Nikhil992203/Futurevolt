import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EngineeringGrid from './components/EngineeringGrid'
import InstallationGallery from './components/InstallationGallery'
import CompanyProfile from './components/CompanyProfile'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EngineeringGrid />
        <InstallationGallery />
        <CompanyProfile />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
