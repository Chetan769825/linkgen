import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import FlowArchitecture from "../components/home/FlowArchitecture";
import DashboardPreview from "../components/home/DashboardPreview";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="features">
          <Features />
        </section>

        <section id="flow">
          <FlowArchitecture />
        </section>

        <section id="dashboard">
          <DashboardPreview />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
    </>
  );
}