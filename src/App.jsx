import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { About } from './components/About';
import { ProductsServices } from './components/ProductsServices';
import { UpvcTechnicalCatalog } from './components/UpvcTechnicalCatalog';
import { FinishesInteractive } from './components/FinishesInteractive';
import { WhyRadiant } from './components/WhyRadiant';
import { ProjectsClients } from './components/ProjectsClients';
import { QuoteForm } from './components/QuoteForm';
import { FactoryLocations } from './components/FactoryLocations';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#070D18] text-[#E2E8F0] selection:bg-[#E31B23] selection:text-white overflow-x-hidden">
      {/* 1. Header & Navigation */}
      <Navbar />

      <main>
        {/* 2. Hero Landing */}
        <Hero />

        {/* 3. Company Trust Statistics */}
        <TrustStats />

        {/* 4. About Radiant Window Systems LLP */}
        <About />

        {/* 5. Products and Services */}
        <ProductsServices />

        {/* 6. AMAZE uPVC Technical Catalog (Casement, Sliding, Auxiliary, Reinforcement) */}
        <UpvcTechnicalCatalog />

        {/* 7. Colours and Finishes Interactive Preview */}
        <FinishesInteractive />

        {/* 8. Why Radiant Window Systems LLP */}
        <WhyRadiant />

        {/* 9. Projects and Client Showcase */}
        <ProjectsClients />

        {/* 10. Get a Quote Form */}
        <QuoteForm />

        {/* 11. Factory Locations & Experience Centers */}
        <FactoryLocations />
      </main>

      {/* 12. Corporate Technical Footer */}
      <Footer />
    </div>
  );
}

export default App;
