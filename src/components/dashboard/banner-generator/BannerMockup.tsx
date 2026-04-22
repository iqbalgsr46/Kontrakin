import Image from 'next/image';
import { Eye, ZoomOut, ZoomIn } from 'lucide-react';

export default function BannerMockup() {
  return (
    <div className="lg:col-span-8">
      {/* Mockup Workspace Container */}
      <div className="bg-surface-variant rounded-xl border border-outline-variant min-h-[400px] lg:min-h-[700px] h-full flex flex-col relative overflow-hidden">
        
        {/* Workspace Header */}
        <div className="bg-surface-container-lowest border-b border-outline-variant p-md flex justify-between items-center z-10">
          <div className="flex items-center gap-2">
            <Eye className="text-on-surface-variant w-5 h-5" />
            <span className="font-label-md text-label-md text-on-background">Pratinjau Langsung</span>
          </div>
          <div className="flex items-center gap-2 bg-surface-container px-sm py-1 rounded-full border border-outline-variant">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Sinkron dengan Unit 102</span>
          </div>
        </div>

        {/* Mockup Canvas Area */}
        <div 
          className="flex-1 flex items-center justify-center p-lg relative" 
          style={{ backgroundImage: 'radial-gradient(#d3e4fe 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        >
          {/* The Physical Banner Mockup */}
          <div className="bg-surface-container-lowest w-[240px] h-[420px] sm:w-[280px] sm:h-[490px] lg:w-[320px] lg:h-[560px] relative flex flex-col items-center justify-between py-6 px-4 lg:py-8 lg:px-6 text-center transform transition-transform hover:scale-105 duration-300 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1),0_0_10px_rgba(0,0,0,0.05)]">
            
            {/* Grommets (Holes) */}
            <div className="absolute w-3 h-3 rounded-full bg-slate-200 border-2 border-slate-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] top-4 left-4"></div>
            <div className="absolute w-3 h-3 rounded-full bg-slate-200 border-2 border-slate-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] top-4 right-4"></div>
            <div className="absolute w-3 h-3 rounded-full bg-slate-200 border-2 border-slate-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] bottom-4 left-4"></div>
            <div className="absolute w-3 h-3 rounded-full bg-slate-200 border-2 border-slate-300 shadow-[inset_0_1px_3px_rgba(0,0,0,0.2)] bottom-4 right-4"></div>

            {/* Banner Content Top */}
            <div className="flex flex-col items-center gap-2 w-full">
              <div className="bg-primary/10 text-primary font-h3 text-h3 px-4 py-1 rounded-full font-bold mb-2">
                Kost Melati Putih
              </div>
              <h2 className="font-black text-3xl leading-none text-on-background uppercase tracking-tight w-full border-b-4 border-primary pb-2 font-[family-name:var(--font-plus-jakarta-sans)]">
                TERIMA<br/>KOST PUTRI
              </h2>
              <p className="font-label-md text-label-md text-on-surface-variant mt-2 font-bold">
                Kamar Mandi Dalam, AC, WiFi Cepat
              </p>
            </div>

            {/* Banner Content Middle (QR Code) */}
            <div className="flex flex-col items-center gap-3 bg-surface-container p-4 rounded-xl border-2 border-dashed border-outline-variant relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-surface-container-lowest px-2 font-label-sm text-label-sm text-primary font-bold">
                SCAN DI SINI
              </div>
              {/* Mock QR Code Image */}
              <div className="w-40 h-40 bg-white p-2 rounded shadow-sm border border-outline-variant">
                <Image 
                  alt="QR Code Mockup" 
                  className="w-full h-full object-cover mix-blend-multiply" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn6uvXSTHdIr3D5wyl1nFznizUA5AzXB-pZ_Vwbp_BHeSehgpZTuZQ1sUtSurfAt4UARSYJ8EUL2TRadwoNSfYNlipGytkE6_M1arv8_tLYKvW2BrM0excfCMotV6ftyPCHZWS75Um1a-J-4jGjlu1cLr7D9KIOHk4a4C8JKqAMV2p0ADJOYamJQvb7HvBNkILLj7MepRnkt0H2MDHdQNHWZASSgZ84hCal2yx6j5AUT69nP5tw3yz8ial94LVO7JmwYdzKSjWM4nK"
                  width={160}
                  height={160}
                />
              </div>
              <p className="font-label-sm text-label-sm text-on-background text-center px-2">
                Arahkan kamera HP Anda untuk melihat foto dalam unit & harga.
              </p>
            </div>

            {/* Banner Content Bottom */}
            <div className="flex flex-col items-center gap-1 w-full mt-4">
              <div className="text-xl font-bold text-error">
                Rp 1.500.000 / Bulan
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant mt-2 bg-surface-container-lowest w-full justify-center py-2 border-t border-outline-variant">
                <Image 
                  alt="App Icon" 
                  className="w-5 h-5 rounded opacity-80" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCN7CFztp6htvqeiXGwe8s6mEKJa7cP-TneaSxSS81TJdReklrmXHr8LoCS3gMXSpuX48pJk2rl8AgpOz8wM5EE-io2nyGfIkGU4zCpPRz6GgTPphA3b_C_OcZ5BT-uJbrIxAmtmP_xhdvuxNNCt3Vf6mtVWB2XD7lMojw-njnpEvqdPkscYmsVlWGaA-7_6KrNwNX7pLK4CdLfOfjQV08oK2yfXQ_AiM-6kGdt435gGtaocA3cczBZ6570ju15RrwJA-_d86jXRk5r"
                  width={20}
                  height={20}
                />
                <span className="font-label-sm text-label-sm font-bold tracking-widest uppercase">Powered by Kontrak.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 right-4 flex bg-surface-container-lowest rounded-lg border border-outline-variant shadow-sm overflow-hidden z-10">
          <button className="p-2 hover:bg-surface-container text-on-surface-variant transition-colors" title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <div className="p-2 px-3 border-x border-outline-variant font-label-sm text-label-sm text-on-background flex items-center">
            45%
          </div>
          <button className="p-2 hover:bg-surface-container text-on-surface-variant transition-colors" title="Zoom In">
            <ZoomIn size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
