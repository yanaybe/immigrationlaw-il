import Header       from './components/Header';
import Hero         from './components/Hero';
import TrustBar     from './components/TrustBar';
import Services     from './components/Services';
import About        from './components/About';
import Process      from './components/Process';
import Testimonials from './components/Testimonials';
import FAQ          from './components/FAQ';
import Contact      from './components/Contact';
import Footer       from './components/Footer';
import WhatsAppFAB  from './components/WhatsAppFAB';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
