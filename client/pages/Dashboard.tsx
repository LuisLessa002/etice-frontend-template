import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#000] text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-poppins font-bold text-brand mb-4">ETICE.IA</h1>
      <p className="text-lg text-gray-400 mb-8">Dashboard em Construção.</p>
      
      <Link href="/">
        <Button variant="outline" className="border-[#333] text-white hover:bg-[#111]">
          Voltar para Home
        </Button>
      </Link>
    </div>
  );
}