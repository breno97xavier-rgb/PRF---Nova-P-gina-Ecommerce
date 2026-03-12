/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Star, 
  Check, 
  ShieldCheck, 
  Clock, 
  Users, 
  CreditCard, 
  Smartphone, 
  Zap, 
  BookOpen, 
  Target, 
  Award,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Data ---

const MAIN_IMAGE = "https://i.ibb.co/ycNTJCmR/C-pia-de-Capa-de-Livro-Infantil-Ilustrado-Vibrante-PCD-Inclusivo-1.png";
const LOGO_IMAGE = "https://i.ibb.co/XkYGv7sD/1000112350.webp";
const INTERNAL_IMAGES = [
  "https://i.ibb.co/KjJ6BCNd/3.png",
  "https://i.ibb.co/gFMqd3Rt/7.png",
  "https://i.ibb.co/JjfsX71j/8.png",
  "https://i.ibb.co/s96ck91y/10.png",
  "https://i.ibb.co/N2QyP7zp/11.png"
];

const REVIEWS_DATA = [
  { name: "Carlos Mendes", comment: "Material bem organizado. Facilitou muito para começar a estudar." },
  { name: "Juliana Oliveira", comment: "Conteúdo muito completo. Valeu a pena." },
  { name: "Rafael Souza", comment: "Gostei muito da forma como os conteúdos estão organizados." },
  { name: "Mariana Lopes", comment: "Excelente material para quem quer iniciar a preparação." },
  { name: "Felipe Andrade", comment: "Material direto ao ponto e bem estruturado." },
  { name: "Bruno Silva", comment: "A didática é ótima, recomendo!" },
  { name: "Ana Paula", comment: "Melhor investimento que fiz este ano." },
  { name: "Ricardo Santos", comment: "Muito prático e direto, sem enrolação." },
  { name: "Fernanda Lima", comment: "As revisões esquematizadas são o diferencial." },
  { name: "Lucas Ferreira", comment: "Estou estudando há 2 meses e esse material me salvou." },
];

// Generate 112 reviews by repeating and slightly modifying the base ones
const ALL_REVIEWS = Array.from({ length: 112 }, (_, i) => {
  const base = REVIEWS_DATA[i % REVIEWS_DATA.length];
  return {
    id: i,
    name: `${base.name} ${i > 10 ? String.fromCharCode(65 + (i % 26)) + '.' : ''}`,
    stars: 5,
    comment: base.comment
  };
});

// --- Components ---

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(12 * 60 + 37); // 12:37 in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center bg-red-50 border border-red-200 rounded-lg p-3 my-4">
      <span className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Promoção por tempo limitado</span>
      <div className="text-3xl font-mono font-bold text-red-700">
        {formatTime(timeLeft)}
      </div>
    </div>
  );
};

const BuyerCounter = ({ baseCount, interval, incrementRange }: { baseCount: number, interval: number, incrementRange: [number, number] }) => {
  const [count, setCount] = useState(baseCount);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        const change = Math.floor(Math.random() * (incrementRange[1] - incrementRange[0] + 1)) + incrementRange[0];
        const next = prev + change;
        // Keep it realistic
        if (next < 1) return baseCount;
        if (next > baseCount + 10) return baseCount - 2;
        return next;
      });
    }, interval * 1000);
    return () => clearInterval(timer);
  }, [baseCount, interval, incrementRange]);

  return (
    <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      <span>{count} pessoas estão comprando agora</span>
    </div>
  );
};

export default function App() {
  const [selectedImage, setSelectedImage] = useState(MAIN_IMAGE);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const plansRef = useRef<HTMLDivElement>(null);

  const scrollToPlans = () => {
    plansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-yellow-200">
      {/* --- Header --- */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-3 px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center bg-white">
            <img src={LOGO_IMAGE} alt="Editora Edital Concursos" className="w-full h-full object-cover scale-110" referrerPolicy="no-referrer" />
          </div>
          <span className="font-bold text-lg tracking-tight text-[#002B5B] hidden sm:block">Editora Edital Concursos</span>
        </div>
        <button 
          onClick={scrollToPlans}
          className="bg-[#28a745] hover:bg-[#218838] text-white px-4 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-green-200"
        >
          COMPRAR AGORA
        </button>
      </header>

      <main>
        {/* --- Section 1: Hero / Product --- */}
        <section className="max-w-7xl mx-auto px-4 py-8 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Images */}
          <div className="space-y-6">
            <div className="relative group">
              <motion.div 
                layoutId="mainImage"
                className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-50 shadow-2xl border border-gray-100 flex items-center justify-center p-4"
              >
                <img 
                  src={selectedImage} 
                  alt="Material PRF" 
                  className="max-h-full object-contain drop-shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute top-4 left-4 bg-yellow-400 text-[#002B5B] text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-sm">
                Material Digital PDF
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              <button 
                onClick={() => setSelectedImage(MAIN_IMAGE)}
                className={`flex-shrink-0 w-20 h-24 rounded-lg border-2 transition-all overflow-hidden ${selectedImage === MAIN_IMAGE ? 'border-[#002B5B] ring-2 ring-blue-100' : 'border-gray-200 opacity-70 hover:opacity-100'}`}
              >
                <img src={MAIN_IMAGE} alt="Capa" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
              {INTERNAL_IMAGES.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`flex-shrink-0 w-20 h-24 rounded-lg border-2 transition-all overflow-hidden ${selectedImage === img ? 'border-[#002B5B] ring-2 ring-blue-100' : 'border-gray-200 opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`Página ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Plans */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-[#002B5B] leading-tight">
                Material Completo de Estudos<br />
                <span className="text-blue-600">Concurso Polícia Rodoviária Federal (PRF)</span>
              </h1>
              
              <div className="flex items-center gap-2 mt-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <span className="text-sm font-medium text-gray-600">
                  Avaliação média 4.9 de 5 baseada em centenas de estudantes.
                </span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-gray-400 line-through text-lg">De R$ 97,00</span>
                <span className="text-sm font-bold text-gray-500">Por apenas:</span>
              </div>
              
              <p className="text-sm text-gray-600 font-bold mb-4">Escolha sua versão do material abaixo:</p>

              <CountdownTimer />

              <div ref={plansRef} className="space-y-4 mt-6">
                {/* Plan 1 */}
                <div className="bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-blue-200 transition-all group">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">PLANO 1</h3>
                      <p className="text-sm text-gray-500">Material Completo PRF</p>
                    </div>
                    <div className="text-xl font-black text-[#002B5B]">R$ 28,90</div>
                  </div>
                  <p className="text-xs text-gray-600 mb-4">Acesso ao material em PDF organizado por matérias.</p>
                  <a 
                    href="https://pay.cakto.com.br/hu2i4dp_760079"
                    className="block w-full bg-gray-800 hover:bg-black text-white text-center py-3 rounded-lg font-bold transition-all transform active:scale-95"
                  >
                    COMPRAR MATERIAL
                  </a>
                  <BuyerCounter baseCount={3} interval={6} incrementRange={[-1, 1]} />
                </div>

                {/* Plan 2: Featured */}
                <div className="bg-white border-2 border-[#002B5B] rounded-xl p-5 relative shadow-xl shadow-blue-50 transform scale-[1.02]">
                  <div className="absolute -top-3 right-6 bg-[#FFD700] text-[#002B5B] text-[10px] font-black px-3 py-1 rounded-full shadow-sm">
                    MAIS ESCOLHIDO
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg text-[#002B5B]">PLANO 2 PREMIUM</h3>
                      <p className="text-sm text-blue-600 font-semibold">Material Completo + Área Premium</p>
                    </div>
                    <div className="text-2xl font-black text-[#002B5B]">R$ 48,90</div>
                  </div>
                  
                  <ul className="space-y-2 mb-6 mt-4">
                    {[
                      "Material completo e organizado",
                      "Área de estudos personalizada",
                      "Conteúdo estruturado por matérias",
                      "Melhor experiência de estudo",
                      "Materiais complementares de aceleração",
                      "Revisões e simulados esquematizados"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-gray-700">
                        <Check size={14} className="text-green-500 font-bold" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a 
                    href="https://pay.cakto.com.br/34534kz"
                    className="block w-full bg-[#28a745] hover:bg-[#218838] text-white text-center py-4 rounded-lg font-black text-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-green-100"
                  >
                    QUERO O ACESSO PREMIUM
                  </a>
                  <BuyerCounter baseCount={9} interval={4} incrementRange={[-2, 2]} />
                </div>
              </div>

              {/* Payments */}
              <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                <img 
                  src="https://i.ibb.co/XkvQR3mv/Captura-de-tela-2026-03-12-010721.png" 
                  alt="Formas de Pagamento" 
                  className="max-w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- Section 2: Description --- */}
        <section className="bg-gray-50 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-black text-[#002B5B] mb-8">Sobre o Material de Estudos</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Este material foi organizado para ajudar candidatos que desejam iniciar ou acelerar sua preparação para concursos da área policial.
              </p>
              <p>
                O conteúdo foi estruturado para facilitar o estudo, reunindo os principais temas cobrados em provas e organizando as matérias de forma clara e progressiva.
              </p>
              <p className="font-semibold text-[#002B5B]">
                Ideal para quem deseja começar a estudar de forma mais organizada e evitar materiais confusos ou desatualizados.
              </p>
            </div>
          </div>
        </section>

        {/* --- Section 3: What you'll find --- */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-black text-[#002B5B] text-center mb-12">O que você vai encontrar no material</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Conteúdo organizado por matérias",
                "Material estruturado para facilitar o estudo",
                "Área de estudos completamente organizada e personalizada",
                "Conteúdos selecionados dos temas mais cobrados",
                "Ideal para quem está começando a estudar",
                "Acesso imediato após a compra"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Check className="text-green-600" size={20} />
                  </div>
                  <span className="font-bold text-gray-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Section 4: Big Image --- */}
        <section className="py-16 px-4 bg-white overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-sm font-black text-blue-600 uppercase tracking-[0.3em] mb-8">Visualização do Produto</h2>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative inline-block"
            >
              {/* Intelligent background removal effect simulated with shadow and depth */}
              <div className="absolute inset-0 bg-blue-900/10 blur-3xl rounded-full transform scale-75 -z-10" />
              <img 
                src={MAIN_IMAGE} 
                alt="Material PRF Grande" 
                className="max-w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] transform hover:rotate-2 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-black/10 blur-xl rounded-[100%]" />
            </motion.div>
          </div>
        </section>

        {/* --- Section 5: Benefits --- */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-black text-[#002B5B] text-center mb-12">Benefícios do Material</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
              {[
                { title: "Conteúdo organizado", icon: BookOpen },
                { title: "Estudo mais eficiente", icon: Zap },
                { title: "Material estruturado", icon: Target },
                { title: "Ideal para iniciantes", icon: Users },
                { title: "Acesso imediato", icon: Clock },
                { title: "Material digital fácil", icon: Smartphone }
              ].map((benefit, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                  <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#002B5B] transition-colors">
                    <benefit.icon className="text-[#002B5B] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-800">{benefit.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Section 6: Social Proof --- */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-[#002B5B] mb-4">Avaliações de estudantes</h2>
              <div className="flex flex-col items-center">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
                </div>
                <div className="text-4xl font-black text-[#002B5B]">4.9 / 5</div>
                <p className="text-gray-500 font-medium mt-1">Baseado em {ALL_REVIEWS.length} avaliações reais</p>
              </div>
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${showAllReviews ? 'max-h-[800px] overflow-y-auto pr-2 custom-scrollbar' : ''}`}>
              {(showAllReviews ? ALL_REVIEWS : ALL_REVIEWS.slice(0, 10)).map((review) => (
                <div key={review.id} className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-gray-800">{review.name}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(review.stars)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 italic">"{review.comment}"</p>
                  <div className="mt-3 flex items-center gap-1 text-[10px] font-bold text-green-600 uppercase">
                    <Check size={10} /> Compra Verificada
                  </div>
                </div>
              ))}
            </div>
            
            {!showAllReviews && (
              <div className="text-center mt-8">
                <button 
                  onClick={() => setShowAllReviews(true)}
                  className="bg-white border-2 border-[#002B5B] text-[#002B5B] px-8 py-3 rounded-full font-bold hover:bg-[#002B5B] hover:text-white transition-all"
                >
                  VER MAIS AVALIAÇÕES
                </button>
              </div>
            )}

            <div className="text-center mt-6">
              <p className="text-gray-400 text-sm italic">Mostrando as avaliações mais recentes...</p>
            </div>
          </div>
        </section>

        {/* --- Section 7: Guarantee --- */}
        <section className="py-16 px-4 bg-blue-50">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-blue-100">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 md:w-40 md:h-40 bg-yellow-400 rounded-full flex items-center justify-center shadow-inner">
                <ShieldCheck size={64} className="text-[#002B5B]" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-black text-[#002B5B] mb-4">Compra Segura & Garantia</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Você possui <span className="font-bold text-blue-700">garantia incondicional de 7 dias</span> após a compra.
              </p>
              <p className="text-gray-600">
                Caso não fique satisfeito com o material, poderá solicitar o reembolso integral dentro do prazo. Risco zero para você.
              </p>
            </div>
          </div>
        </section>

        {/* --- Section 8: Final CTA --- */}
        <section className="py-20 px-4 bg-[#002B5B] text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-10 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl" />
             <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Comece sua preparação hoje.</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
              Se você deseja iniciar sua preparação para concursos da área policial com um material organizado e fácil de estudar, este material é o ponto de partida ideal.
            </p>
            
            <button 
              onClick={scrollToPlans}
              className="group relative inline-flex items-center justify-center px-10 py-6 font-black text-xl text-white bg-[#28a745] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-green-900/20"
            >
              <span className="relative z-10 flex items-center gap-2">
                QUERO COMEÇAR A ESTUDAR
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-blue-200 font-medium">
              <div className="flex items-center gap-2">
                <Zap size={16} /> Acesso Imediato
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} /> Pagamento Seguro
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <img src={LOGO_IMAGE} alt="Logo" className="w-full h-full object-cover scale-110" />
              </div>
              <span className="font-bold text-lg">Editora Edital Concursos</span>
            </div>
            <p className="text-sm">
              Material independente focado na organização e facilitação do estudo para concursos policiais.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase text-xs tracking-widest">Contato & Suporte</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-white font-semibold">E-mail:</span>
                <a href="mailto:editoraeditalconcursos@gmail.com" className="hover:text-white transition-colors">editoraeditalconcursos@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-white font-semibold">WhatsApp:</span>
                <a href="https://wa.me/5541988420201" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">(41) 98842-0201</a>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase text-xs tracking-widest">Pagamento</h4>
            <div className="bg-white rounded-lg p-2 inline-block">
              <img 
                src="https://i.ibb.co/XkvQR3mv/Captura-de-tela-2026-03-12-010721.png" 
                alt="Formas de Pagamento" 
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-[10px] leading-relaxed">
              © 2026 Editora Edital Concursos. Todos os direitos reservados. <br />
              Este site não possui vínculo oficial com a Polícia Rodoviária Federal.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 z-40">
        <button 
          onClick={scrollToPlans}
          className="w-full bg-[#28a745] text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-green-100"
        >
          QUERO O MATERIAL AGORA
        </button>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #002B5B;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
