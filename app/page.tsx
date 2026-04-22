// app/page.tsx
import Header from "../app/components/Header";
import Hero from "../app/components/Hero";
import Engineering from "./components/Engineering";
import Footer from "./components/Footer";
import Inventory from "./components/Inventory";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-blue-600 selection:text-white">
      <Header />

      <Hero />
      <Inventory />
      <Engineering />
      <Footer />
    </main>
  );
}
