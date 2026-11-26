import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { About } from './components/About';
import { ProductsServices } from './components/ProductsServices';
import { UpvcTechnicalCatalog } from './components/UpvcTechnicalCatalog';
import { WhyRadiant } from './components/WhyRadiant';
import { ProjectsClients } from './components/ProjectsClients';
import { QuoteForm } from './components/QuoteForm';
import { FactoryLocations } from './components/FactoryLocations';
import { Footer } from './components/Footer';

// Lazy-load Radiant 3D Studio to keep initial page bundle ultra-lean
const Radiant3DStudio = React.lazy(() => 
  import('./components/Radiant3DStudio/Radiant3DStudio').then((m) => ({ default: m.Radiant3DStudio }))
);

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

        {/* 7. Radiant 3D Studio Architectural Configurator (Lazy Loaded) */}
        <React.Suspense fallback={
          <div className="py-24 max-w-7xl mx-auto px-4 sm:px-8">
            <div className="h-[460px] rounded-2xl bg-[#050B14] border border-white/10 flex flex-col items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-[#E31B23] border-t-transparent animate-spin mb-3"></div>
              <span className="text-xs font-mono text-slate-400">Loading Radiant 3D Studio...</span>
            </div>
          </div>
        }>
          <Radiant3DStudio />
        </React.Suspense>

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
