import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Features from '../components/Features';
import Steps from '../components/Steps';
import Faq from '../components/Faq';
import Cta from '../components/Cta';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-void font-sans text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Steps />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
