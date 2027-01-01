import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";
import Footer from "@/components/Footer";
import BubblePond from "@/components/BubblePond";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] relative">
      <BubblePond />
      <Navbar />
      <main className="flex-1 relative z-10">
        <Dashboard />
      </main>
      <Footer />
    </div>
  );
}
