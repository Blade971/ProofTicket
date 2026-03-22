"use client";

import { SolanaProvider } from '@/components/SolanaProvider';
import { QRGenerator } from '@/components/QRGenerator';

export default function Home() {
  return (
    <SolanaProvider>
      <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-black text-white font-sans antialiased overflow-hidden">
        
        {/* TEXTURA DE FONDO - Granulado sutil (Rock Distortion) */}
        <div className="fixed inset-0 bg-[url('/noise.svg')] opacity-20 pointer-events-none"></div>

        {/* LUCES DE ESCENARIO DRAMÁTICAS (RED & PURPLE GLOW) */}
        <div className="fixed -bottom-64 -left-64 w-[500px] h-[500px] bg-red-800 rounded-full mix-blend-screen filter blur-[160px] opacity-25 pointer-events-none animate-pulse-slow"></div>
        <div className="fixed -top-64 -right-64 w-[500px] h-[500px] bg-purple-900 rounded-full mix-blend-screen filter blur-[160px] opacity-25 pointer-events-none animate-pulse-slow-delay"></div>

        <div className="z-10 max-w-3xl w-full flex flex-col items-center">
          
          {/* BRANDING PROOFTICKET - Tipografía Rockera */}
          <div className="mb-14 text-center">
            <h1 className="text-8xl font-black tracking-[-0.1em] leading-none bg-clip-text text-transparent bg-gradient-to-b from-red-200 via-red-600 to-purple-800 drop-shadow-[0_0_30px_rgba(239,68,68,0.5)]">
              PROOFTICKET
            </h1>
            <p className="mt-2 text-red-100 font-mono text-xs tracking-[0.4em] uppercase opacity-60">
              // NO DISTORTION, JUST ACCESS //
            </p>
          </div>
          
          {/* CONTENEDOR DE ACCESO - Estilo Panel de Amplificador */}
          <div className="relative group w-full max-w-lg">
            
            {/* BORDE DE LUZ ROJA ANIMADA */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-red-600 via-purple-700 to-red-600 rounded-[30px] blur opacity-50 group-hover:opacity-100 transition duration-1000 animate-tilt-slow"></div>
            
            {/* PANEL PRINCIPAL (GLASS & TEXTURE) */}
            <div className="relative bg-zinc-950/90 p-12 rounded-[26px] border border-zinc-900backdrop-blur-3xl flex flex-col items-center gap-10 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.8)]">
              
              <div className="w-full text-center space-y-3">
                <h2 className="text-3xl font-extrabold text-white tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-400">
                  Your Digital Backstage Pass
                </h2>
                <div className="h-0.5 w-16 bg-red-600 mx-auto rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest mt-2">
                  Rock Show // Solana Verified
                </p>
              </div>

              {/* INTEGRACIÓN DEL CLIENTE SOLANA */}
              <div className="solana-qr-container w-full flex flex-col items-center gap-6">
                <QRGenerator eventId="LIVE_ROCK_CONCERT" />
              </div>

            </div>
          </div>

          <p className="mt-16 text-zinc-700 font-mono text-[9px] tracking-[0.4em] uppercase hover:text-red-500 transition-colors cursor-crosshair">
            Proof of Access - Distribuido en Solana Blockchain
          </p>
        </div>

        {/* ESTILOS DE PERSONALIZACIÓN DE LIBRERÍAS (Copiado a globals.css si prefieres) */}
        <style jsx global>{`
          @keyframes animate-tilt-slow {
            0%, 100% { transform: rotate(0deg); opacity: 0.5; }
            50% { transform: rotate(0.8deg); opacity: 0.8; }
          }
          .animate-tilt-slow {
            animation: animate-tilt-slow 12s infinite ease-in-out;
          }
          .animate-pulse-slow {
            animation: pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          .animate-pulse-slow-delay {
            animation: pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite 5s;
          }

          /* PERSONALIZACIÓN DE BOTONES ADAPTER - Estilo Metal Oscuro */
          .wallet-adapter-button {
            background: #09090b !important; /* Zinc 950 */
            border: 1px solid #27272a !important; /* Zinc 800 */
            color: #d1d5db !important; /* Zinc 300 */
            border-radius: 12px !important;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace !important;
            font-size: 13px !important;
            font-weight: 700 !important;
            letter-spacing: 0.05em !important;
            text-transform: uppercase !important;
            transition: all 0.4s ease !important;
            width: 100% !important;
            justify-content: center !important;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3) !important;
          }
          .wallet-adapter-button:hover {
            background: #18181b !important; /* Zinc 900 */
            border-color: #ef4444 !important; /* Red 500 */
            color: #ffffff !important;
            box-shadow: 0 0 25px rgba(239, 68, 68, 0.3) !important;
            transform: translateY(-1px) !important;
          }

          /* BOTÓN GENERAR TICKET - Degradado de Fuego */
          button.bg-purple-600 {
            background: linear-gradient(135deg, #b91c1c 0%, #4c1d95 100%) !important;
            background-size: 150% 150% !important;
            border: none !important;
            border-radius: 12px !important;
            padding: 16px 32px !important;
            font-size: 14px !important;
            font-weight: 900 !important;
            text-transform: uppercase !important;
            letter-spacing: 2px !important;
            color: #ffffff !important;
            box-shadow: 0 10px 30px -5px rgba(185, 28, 28, 0.5) !important;
            transition: 0.4s !important;
            animation: button-gradient 4s ease infinite;
          }
          button.bg-purple-600:hover {
            transform: scale(1.03) translateY(-2px) !important;
            box-shadow: 0 15px 40px -5px rgba(185, 28, 28, 0.7) !important;
          }

          /* CONTENEDOR DEL QR - Estilo Negativo (Blanco sobre Negro) */
          .bg-white.rounded-2xl {
            background: rgba(0, 0, 0, 0.8) !important;
            border: 2px solid #ef4444 !important; /* Red 500 */
            padding: 24px !important;
            border-radius: 24px !important;
            box-shadow: 0 0 50px -5px rgba(239, 68, 68, 0.6) !important;
            backdrop-filter: blur(15px);
            animation: qr-entrance 1s ease-out;
            position: relative;
          }
          
          /* Invertimos el QR para que sea blanco */
          canvas {
            filter: invert(1) brightness(1.2);
            mix-blend-mode: screen;
            border-radius: 8px;
          }
          
          /* Agregamos una púa de guitarra de fondo sutil al QR */
          .bg-white.rounded-2xl::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: url('/pick-icon.svg'); /* Opcional, si tienes el icono */
            background-repeat: no-repeat;
            background-position: center;
            background-size: 60%;
            opacity: 0.05;
          }

          @keyframes button-gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes qr-entrance {
            from { opacity: 0; transform: translateY(30px) scale(0.9); filter: blur(10px); }
            to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); }
          }
        `}</style>

      </main>
    </SolanaProvider>
  );
}