import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Steps from "./components/Steps";
import Dashboard from "./components/Dashboard";
import NinaWidget from "./components/NinaWidget";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Steps />
        <Dashboard />
      </main>
      <Footer />
      <NinaWidget />
    </>
  );
}
