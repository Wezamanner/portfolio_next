import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';
import PortfolioData from '@/components/PortfolioData';
import { Suspense } from 'react';

export default  async function Home() {
  
    return (
        <main className="relative">
          <Nav />
            <Hero />
            <About />
            <Suspense fallback={<p>.... is Loading</p>}>
           <PortfolioData />
            </Suspense>
            <Contact />
            <Footer />
        </main>
    );
}

