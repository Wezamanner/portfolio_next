import About from '@/components/About';
import Skill from '@/components/Skill';
import Project from '@/components/Project';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Nav from '@/components/Nav';


export default function Home() {
    return (
        <main className="relative">
          <Nav />
            <Hero />
            <About />
            <Skill />
            <Project />
            <Contact />
            <Footer />
        </main>
    );
}

