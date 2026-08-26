import { useState } from 'react'

const WHATSAPP = "5513999999999" // <- TROQUE PELO NÚMERO REAL COM DDD
const INSTAGRAM = "https://instagram.com/albertoguijencorretor"
const WHATSAPP_LINK = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

const imoveis = [
  {
    id: "ilhabela",
    codigo: "Residencial Ilhabela",
    bairro: "Macuco",
    cidade: "Santos/SP",
    preco: 385000,
    precoLabel: "A partir de R$ 385.000",
    tag: "Minha Casa Minha Vida",
    tagColor: "bg-emerald-600",
    destaque: "PRONTO PARA MORAR",
    area: "50 m²",
    quartos: 2,
    vagas: "1 moto + coletivas carro",
    banheiros: 1,
    imagem: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=60",
    descricaoCurta: "Novo, pronto para morar e com financiamento MCMV + FGTS. Ideal para sair do aluguel ou investir.",
    descricao: "Quer sair do aluguel e conquistar seu primeiro imóvel? O Residencial Ilhabela, no bairro Macuco, em Santos, é um empreendimento novo, pronto para morar e com possibilidade de financiamento pelo Minha Casa Minha Vida.",
    detalhes: [
      "Apartamentos de 2 dormitórios, ~50 m², amplos e ventilados",
      "Cozinha espaçosa, piso em porcelanato Portobello, gás encanado",
      "1 vaga garantida para moto + vagas coletivas para carros",
      "Condomínio novo com elevador - Térreo + 3 andares, Blocos A e B",
      "Lazer: Piscina, churrasqueira, câmeras, portão eletrônico, interfone e reconhecimento facial",
    ],
    localizacao: "Próximo ao VLT, Universidade Lusíada, UNILUS, Hospital Guilherme Álvaro, Hospital dos Estivadores, Av. Afonso Pena, Porto de Santos, mercados e farmácias.",
    invest: "Além de moradia, ótimo para investimento: alta demanda por locação perto de faculdades, hospitais, VLT e Porto.",
    renda: "Renda familiar sugerida a partir de R$ 5 mil (sujeita à análise)",
    whatsappMsg: "Olá Alberto! Tenho interesse no Residencial Ilhabela, no Macuco (a partir de R$ 385 mil). Quero simular a entrada e parcela para minha renda."
  },
  {
    id: "gonzaga",
    codigo: "Estúdio Gonzaga",
    bairro: "Gonzaga",
    cidade: "Santos/SP",
    preco: 330000,
    precoLabel: "R$ 330.000",
    tag: "A 1 quadra da praia",
    tagColor: "bg-sky-600",
    destaque: "PERMITE AIRBNB",
    area: "29 m²",
    quartos: 1,
    vagas: "Vaga coletiva (suficiente)",
    banheiros: 1,
    imagem: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=60",
    descricaoCurta: "Venda de porteira fechada, com ar-condicionado. Perfeito para praia ou renda com temporada.",
    descricao: "Seu estúdio a uma quadra da praia no Gonzaga, em Santos!",
    detalhes: [
      "29 m² inteligentes e bem aproveitados",
      "Ar-condicionado instalado",
      "Venda de porteira fechada (mobiliado)",
      "Prédio permite Airbnb - liberado para locação por temporada",
      "Vagas coletivas no prédio - suficiente para moradores",
    ],
    localizacao: "Gonzaga, a 1 quadra da praia. Região mais valorizada de Santos, com comércio, shopping, bares e praia a pé.",
    invest: "Excelente para investidor: alta ocupação no Airbnb por estar a 1 quadra da praia no Gonzaga.",
    renda: null,
    whatsappMsg: "Olá Alberto! Tenho interesse no Estúdio do Gonzaga de R$ 330 mil (29m², 1 quadra da praia, permite Airbnb). Quero agendar visita!"
  },
  {
    id: "ponta",
    codigo: "Cód: 8020 - Ponta da Praia",
    bairro: "Ponta da Praia",
    cidade: "Santos/SP",
    preco: 550000,
    precoOriginal: 585000,
    precoLabel: "POR R$ 550.000",
    tag: "ABAIXOU O PREÇO 🔥",
    tagColor: "bg-red-600",
    destaque: "105 M² - RETROFIT",
    area: "105 m²",
    quartos: 2,
    vagas: "1 demarcada",
    banheiros: 2,
    imagem: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60",
    descricaoCurta: "Amplo, arejado e com charme vintage. Potencial enorme para retrofit e valorização.",
    descricao: "Apartamento amplo, bem localizado e com potencial para deixar exatamente do seu jeito.",
    detalhes: [
      "105 m² - 2 dormitórios com ventilador, ambientes bem arejados",
      "Banheiro amplo + banheiro de apoio",
      "Sala espaçosa com charme vintage (cara de casa de avó)",
      "Cozinha ampla + área de serviço grande e ventilada",
      "Vaga de garagem demarcada",
      "Ideal para retrofit e modernização - grande valorização"
    ],
    localizacao: "Ponta da Praia, próximo à academia Corpo de Corpo, Rebouças, mercados, sorveteria, padaria e serviços.",
    invest: "Imóvel com muito potencial de transformação e valorização na Ponta da Praia.",
    renda: null,
    whatsappMsg: "Olá Alberto! Tenho interesse no apartamento da Ponta da Praia (Cód 8020, 105m², R$ 550 mil). Quero conhecer!"
  }
]

function formatBRL(v) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}

export default function App() {
  const [filtro, setFiltro] = useState("Todos")
  const [modal, setModal] = useState(null)
  const [sim, setSim] = useState({ renda: "", entrada: "", fgts: "sim", imovel: "Residencial Ilhabela - R$ 385.000" })
  const [menuOpen, setMenuOpen] = useState(false)

  const bairros = ["Todos", "Macuco", "Gonzaga", "Ponta da Praia"]
  const filtrados = filtro === "Todos" ? imoveis : imoveis.filter(i => i.bairro === filtro)

  const handleSimulacao = (e) => {
    e.preventDefault()
    const msg = `Olá Alberto! Quero simulação de financiamento:\n\n🏠 Imóvel: ${sim.imovel}\n💰 Renda: R$ ${sim.renda}\n💵 Entrada: R$ ${sim.entrada}\n🏦 Usar FGTS: ${sim.fgts}\n\nQuanto ficaria a parcela?`
    window.open(WHATSAPP_LINK(msg), '_blank')
  }

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* TOP BAR */}
      <div className="bg-[#0B1D33] text-white text-xs sm:text-sm">
        <div className="max-w-[1240px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-6">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block"></span> CRECI 329104</span>
            <span className="hidden sm:inline opacity-60">|</span>
            <span className="hidden sm:inline">⚖️ Avaliador de Imóveis</span>
            <span className="hidden lg:inline opacity-60">|</span>
            <span className="hidden lg:inline">📍 Santos e região</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={INSTAGRAM} target="_blank" className="hover:text-[#C5A880] flex items-center gap-1.5 transition">📸 @albertoguijencorretor</a>
            <span className="hidden sm:inline opacity-40">|</span>
            <span className="hidden sm:inline">32 posts • 1.9k seguidores</span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-[1240px] mx-auto px-4 h-[72px] flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0B1D33] flex items-center justify-center text-[#C5A880] font-extrabold text-lg leading-none">AG</div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight text-[#0B1D33] text-[17px] flex items-center gap-1.5">Alberto Guijen <span className="hidden sm:inline text-[#C5A880]">|</span> <span className="hidden sm:inline text-stone-500 font-semibold">Corretor</span></div>
              <div className="text-xs text-stone-500 font-medium -mt-0.5">Imóveis para morar ou investir • Santos</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-stone-700">
            <a href="#imoveis" className="hover:text-[#0B1D33]">Imóveis</a>
            <a href="#sobre" className="hover:text-[#0B1D33]">Sobre</a>
            <a href="#simulacao" className="hover:text-[#0B1D33]">Simulação</a>
            <a href="#contato" className="hover:text-[#0B1D33]">Contato</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href={WHATSAPP_LINK("Olá Alberto! Vi seu site e quero ajuda para comprar/vender um imóvel em Santos.")} target="_blank" className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition shadow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.82 9.82 0 0 0 12 2C6.48 2 2 6.48 2 12a9.86 9.86 0 0 0 1.46 5.13L2 22l5.02-1.32A9.82 9.82 0 0 0 12 22c5.52 0 10-4.48 10-10a9.82 9.82 0 0 0-2.95-7.06M12 20a8 8 0 0 1-4.08-1.11l-.29-.17-2.98.78.79-2.9-.19-.3A8 8 0 0 1 12 4a8 8 0 0 1 8 8 8 8 0 0 1-8 8m6.49-5.98c-.35-.18-2.08-1.03-2.4-1.15-.32-.12-.55-.18-.78.18-.23.35-.9 1.15-1.1 1.39-.2.23-.4.26-.75.09-.35-.18-1.47-.54-2.8-1.73-1.04-.92-1.74-2.06-1.94-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.23-.35.35-.58.12-.23.06-.43-.03-.6-.09-.18-.78-1.88-1.07-2.57-.28-.68-.57-.59-.78-.6l-.67-.01c-.23 0-.6.09-.92.43-.32.35-1.21 1.18-1.21 2.88s1.24 3.34 1.41 3.57c.17.23 2.44 3.72 5.91 5.22.83.36 1.47.57 1.97.73.83.26 1.58.22 2.17.14.66-.1 2.08-.85 2.37-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.23-.67-.41"/></svg>
              Falar no WhatsApp
            </a>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-10 h-10 rounded-xl border border-stone-200 flex items-center justify-center">☰</button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t bg-white px-4 py-4 flex flex-col gap-3 font-semibold">
            <a onClick={() => setMenuOpen(false)} href="#imoveis">Imóveis</a>
            <a onClick={() => setMenuOpen(false)} href="#sobre">Sobre</a>
            <a onClick={() => setMenuOpen(false)} href="#simulacao">Simulação</a>
            <a onClick={() => setMenuOpen(false)} href={WHATSAPP_LINK("Olá Alberto! Vi seu site e quero ajuda.")} target="_blank" className="bg-emerald-600 text-white text-center py-3 rounded-xl">Falar no WhatsApp</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="max-w-[1240px] mx-auto px-4 pt-6 sm:pt-10 pb-6">
        <div className="bg-white rounded-[28px] border border-stone-200 overflow-hidden shadow-sm grid lg:grid-cols-[1.12fr_0.88fr]">
          <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-[#0B1D33] text-white text-xs font-bold tracking-wide px-3 py-1.5 rounded-full w-fit">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span> ATENDIMENTO EM SANTOS E REGIÃO • CRECI 329104
            </div>
            <h1 className="font-extrabold leading-[0.95] tracking-tight text-[#0B1D33] mt-4 text-[32px] sm:text-[42px] lg:text-[48px]" style={{ fontFamily: 'Playfair Display, serif' }}>
              Seu imóvel <span className="text-[#C5A880]">em Santos</span><br />com quem entende de <span className="underline decoration-[#C5A880]/40 decoration-8 underline-offset-4">morar e investir.</span>
            </h1>
            <p className="text-stone-600 mt-4 leading-relaxed text-[16px] sm:text-[17px] max-w-[560px]">
              🏡 Ajudo você a comprar ou vender imóveis em Santos e região<br />
              <span className="font-semibold text-[#0B1D33]">Investidor, dono de Airbnb’s • Avaliador • 1.9k seguidores</span><br />
              Seja para sair do aluguel, ter seu imóvel de praia ou investir com renda de locação.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <a href={WHATSAPP_LINK("Olá Alberto! Quero ajuda para comprar ou vender um imóvel em Santos.")} target="_blank" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3.5 rounded-full font-extrabold flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition text-sm sm:text-base">
                Falar no WhatsApp agora →
              </a>
              <a href="#imoveis" className="bg-white border-2 border-[#0B1D33] text-[#0B1D33] px-6 py-3.5 rounded-full font-extrabold hover:bg-[#0B1D33] hover:text-white transition text-sm sm:text-base">Ver imóveis em destaque</a>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 max-w-[520px]">
              {[
                { k: "3", l: "Imóveis em\ndestaque" },
                { k: "MCMV", l: "FGTS\nliberado" },
                { k: "Airbnb", l: "Liberado em\ncondomínios" },
              ].map(c => (
                <div key={c.k} className="bg-[#F8F5F0] rounded-2xl p-4 text-center border border-stone-200">
                  <div className="font-extrabold text-[#0B1D33] text-lg leading-none">{c.k}</div>
                  <div className="text-xs text-stone-500 font-semibold whitespace-pre leading-tight mt-1">{c.l}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {["✓ Avaliação gratuita", "✓ Simulação de financiamento", "✓ Acompanhamento até as chaves"].map(t => (
                <span key={t} className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1.5 rounded-full">{t}</span>
              ))}
            </div>
          </div>

          <div className="relative bg-[#0B1D33] p-4 sm:p-6 lg:p-8 flex flex-col">
            <div className="relative rounded-[20px] overflow-hidden flex-1 min-h-[380px] sm:min-h-[440px]">
              <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=60" alt="Santos praia" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/80 via-[#0B1D33]/10 to-transparent"></div>

              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <div className="bg-white/95 backdrop-blur px-3 py-2 rounded-xl text-xs font-extrabold text-[#0B1D33] shadow">🌊 Santos - Gonzaga • Ponta • Macuco</div>
                <a href={INSTAGRAM} target="_blank" className="bg-[#C5A880] text-[#0B1D33] px-3 py-2 rounded-xl text-xs font-extrabold shadow hidden sm:block">📸 Instagram</a>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white rounded-2xl p-4 shadow-xl border border-stone-100">
                  <div className="flex items-center gap-3">
                    <img src="https://i.pravatar.cc/100?img=15" alt="Alberto" className="w-12 h-12 rounded-full object-cover border-2 border-[#C5A880]" />
                    <div className="flex-1">
                      <div className="font-extrabold text-[#0B1D33] leading-none">Alberto Guijen</div>
                      <div className="text-xs text-stone-500 font-semibold">Corretor • CRECI 329104 • Avaliador</div>
                      <div className="flex gap-1 mt-1">
                        {[...Array(5)].map((_, i) => <span key={i} className="text-amber-500 text-xs">★</span>)}
                        <span className="text-xs text-stone-400 ml-1">5.0 • Santos</span>
                      </div>
                    </div>
                    <a href={WHATSAPP_LINK("Olá Alberto! Quero conversar sobre imóveis em Santos.")} target="_blank" className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">↗</a>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="bg-[#F8F5F0] rounded-xl p-2.5 text-center">
                      <div className="text-xs font-extrabold text-[#0B1D33]">🚀 Investidor</div>
                      <div className="text-[11px] text-stone-500 font-semibold">Dono de Airbnb’s</div>
                    </div>
                    <div className="bg-emerald-600 rounded-xl p-2.5 text-center text-white">
                      <div className="text-xs font-extrabold">📲 Resposta rápida</div>
                      <div className="text-[11px] opacity-90 font-semibold">Simulação em minutos</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-white/60 text-xs font-semibold text-center mt-3">📍 Macuco • Gonzaga • Ponta da Praia • Embaré • Boqueirão</div>
          </div>
        </div>
      </section>

      {/* FILTROS */}
      <section id="imoveis" className="max-w-[1240px] mx-auto px-4 py-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-extrabold tracking-widest text-[#C5A880]">IMÓVEIS EM DESTAQUE</div>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#0B1D33] leading-none mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>Oportunidades em Santos</h2>
            <p className="text-stone-500 font-medium mt-2 max-w-[600px]">Selecionados para quem quer <span className="text-[#0B1D33] font-bold">morar, investir ou ter renda com temporada</span>. Clique em ver detalhes para fotos e informações completas.</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-stone-200 shadow-sm">
            {bairros.map(b => (
              <button key={b} onClick={() => setFiltro(b)} className={`px-4 py-2 rounded-full text-sm font-bold transition ${filtro === b ? 'bg-[#0B1D33] text-white shadow' : 'text-stone-600 hover:bg-stone-100'}`}>{b}</button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtrados.map(im => (
            <article key={im.id} className="bg-white rounded-[24px] overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col">
              <div className="relative h-[220px] overflow-hidden">
                <img src={im.imagem} alt={im.codigo} className="w-full h-full object-cover hover:scale-105 transition duration-700" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`${im.tagColor} text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow`}>{im.tag}</span>
                  <span className="bg-white/95 backdrop-blur text-[#0B1D33] text-[11px] font-extrabold px-2.5 py-1 rounded-full">{im.destaque}</span>
                </div>
                <div className="absolute bottom-3 left-3 bg-[#0B1D33] text-white text-xs font-bold px-3 py-1.5 rounded-full">📍 {im.bairro} • {im.cidade}</div>
                {im.precoOriginal && (
                  <div className="absolute top-3 right-3 bg-white text-stone-400 text-xs font-bold px-2 py-1 rounded-full line-through">De {formatBRL(im.precoOriginal)}</div>
                )}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="text-[11px] font-extrabold tracking-widest text-stone-400">{im.codigo.toUpperCase()}</div>
                <div className="font-extrabold text-[#0B1D33] text-[22px] leading-none mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{im.precoLabel}</div>
                {im.id === 'ilhabela' && <div className="text-xs font-bold text-emerald-700 mt-1">💵 FGTS liberado • Renda a partir de R$ 5 mil</div>}
                {im.id === 'gonzaga' && <div className="text-xs font-bold text-sky-700 mt-1">🛋️ Porteira fechada • Ar-condicionado</div>}
                {im.id === 'ponta' && <div className="text-xs font-bold text-red-600 mt-1">🔥 Abaixou de R$ 585 mil • 105 m² com retrofit</div>}

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="bg-[#F8F5F0] border border-stone-200 px-2.5 py-1 rounded-full text-xs font-bold text-[#0B1D33]">📐 {im.area}</span>
                  <span className="bg-[#F8F5F0] border border-stone-200 px-2.5 py-1 rounded-full text-xs font-bold text-[#0B1D33]">🛏️ {im.quartos} dorm</span>
                  <span className="bg-[#F8F5F0] border border-stone-200 px-2.5 py-1 rounded-full text-xs font-bold text-[#0B1D33]">🚗 {im.vagas}</span>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed mt-3 line-clamp-3">{im.descricaoCurta}</p>

                <ul className="mt-3 space-y-1.5">
                  {im.detalhes.slice(0,2).map((d,i)=>(
                    <li key={i} className="text-xs text-stone-600 flex gap-1.5"><span className="text-emerald-600 mt-0.5">✓</span> <span>{d}</span></li>
                  ))}
                </ul>

                <div className="flex gap-2 mt-5">
                  <button onClick={() => setModal(im)} className="flex-1 bg-[#0B1D33] hover:bg-[#132E4D] text-white font-extrabold py-3 rounded-xl text-sm transition">Ver detalhes →</button>
                  <a href={WHATSAPP_LINK(im.whatsappMsg)} target="_blank" className="w-12 h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center text-lg shrink-0">💬</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtrados.length === 0 && <div className="text-center py-12 text-stone-500 font-semibold">Nenhum imóvel encontrado para {filtro}.</div>}
      </section>

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setModal(null)} className="absolute inset-0 bg-[#0B1D33]/70 backdrop-blur-sm"></div>
          <div className="relative bg-white rounded-[24px] max-w-[880px] w-full max-h-[90vh] overflow-auto shadow-2xl border border-stone-200">
            <button onClick={() => setModal(null)} className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white border shadow flex items-center justify-center font-bold">✕</button>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="h-[280px] md:h-full md:min-h-[520px] relative">
                <img src={modal.imagem} alt={modal.codigo} className="absolute inset-0 w-full h-full object-cover md:rounded-l-[24px]" />
                <div className="absolute bottom-3 left-3 bg-[#0B1D33] text-white text-xs font-bold px-3 py-1.5 rounded-full">📍 {modal.bairro} • {modal.cidade}</div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="text-xs font-extrabold tracking-widest text-[#C5A880]">{modal.codigo.toUpperCase()}</div>
                <h3 className="text-2xl font-extrabold text-[#0B1D33] leading-tight mt-1" style={{ fontFamily: 'Playfair Display, serif' }}>{modal.descricao}</h3>
                <div className="text-xl font-extrabold text-[#0B1D33] mt-2">{modal.precoLabel}</div>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <span className="bg-[#F8F5F0] border px-3 py-1.5 rounded-full text-xs font-bold">📐 {modal.area}</span>
                  <span className="bg-[#F8F5F0] border px-3 py-1.5 rounded-full text-xs font-bold">🛏️ {modal.quartos} dorm</span>
                  <span className="bg-[#F8F5F0] border px-3 py-1.5 rounded-full text-xs font-bold">🚗 {modal.vagas}</span>
                </div>
                <div className="mt-5 space-y-2">
                  {modal.detalhes.map((d,i)=>(<div key={i} className="flex gap-2 text-sm text-stone-700"><span className="text-emerald-600 font-bold">✓</span> {d}</div>))}
                </div>
                <div className="bg-[#F8F5F0] rounded-xl p-4 mt-5 border border-stone-200">
                  <div className="text-xs font-extrabold text-[#0B1D33]">📍 LOCALIZAÇÃO</div>
                  <div className="text-sm text-stone-600 mt-1 leading-relaxed">{modal.localizacao}</div>
                  <div className="text-xs font-bold text-emerald-700 mt-2">💡 {modal.invest}</div>
                </div>
                {modal.renda && <div className="text-xs font-bold text-stone-500 mt-3">👨‍👩‍👧 {modal.renda}</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  <a href={WHATSAPP_LINK(modal.whatsappMsg)} target="_blank" className="bg-emerald-600 hover:bg-emerald-700 text-white text-center py-3.5 rounded-xl font-extrabold shadow">💬 Falar no WhatsApp</a>
                  <button onClick={() => { setModal(null); document.getElementById('simulacao')?.scrollIntoView({behavior:'smooth'})}} className="border-2 border-[#0B1D33] text-[#0B1D33] py-3.5 rounded-xl font-extrabold hover:bg-[#0B1D33] hover:text-white transition">📊 Simular parcela</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SOBRE */}
      <section id="sobre" className="max-w-[1240px] mx-auto px-4 py-8">
        <div className="bg-[#0B1D33] rounded-[28px] overflow-hidden grid lg:grid-cols-[0.95fr_1.05fr] text-white">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="inline-flex bg-white/10 border border-white/20 px-3 py-1 rounded-full text-xs font-bold tracking-widest">QUEM É ALBERTO GUIJEN</div>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-none mt-4" style={{ fontFamily: 'Playfair Display, serif' }}>Corretor, avaliador<br /><span className="text-[#C5A880]">e investidor</span> em Santos.</h2>
            <p className="text-white/80 leading-relaxed mt-4">Com <span className="text-white font-bold">CRECI 329104</span>, ajudo você a comprar ou vender com segurança. Como <span className="text-[#C5A880] font-bold">investidor e dono de Airbnb’s</span>, entendo o imóvel como moradia <span className="underline decoration-[#C5A880]">e como investimento</span> — seja MCMV com FGTS ou estúdio para temporada.</p>
            
            <div className="grid grid-cols-2 gap-3 mt-6">
              {[
                { icon: "⚖️", title: "Avaliador", desc: "Avaliação precisa para vender pelo preço justo" },
                { icon: "🏡", title: "Airbnb", desc: "Prédios liberados e gestão de temporada" },
                { icon: "💰", title: "MCMV + FGTS", desc: "Enquadramento e simulação na hora" },
                { icon: "📍", title: "Santos", desc: "Macuco, Gonzaga, Ponta da Praia e região" },
              ].map(c=>(
                <div key={c.title} className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-4">
                  <div className="text-xl">{c.icon}</div>
                  <div className="font-extrabold mt-1 text-sm">{c.title}</div>
                  <div className="text-white/70 text-xs leading-tight mt-1">{c.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <a href={WHATSAPP_LINK("Olá Alberto! Quero uma avaliação do meu imóvel em Santos.")} target="_blank" className="bg-[#C5A880] hover:bg-[#A88B62] text-[#0B1D33] px-6 py-3 rounded-full font-extrabold text-sm">Quero avaliação gratuita</a>
              <a href={INSTAGRAM} target="_blank" className="bg-white/10 border border-white/20 px-6 py-3 rounded-full font-bold text-sm hover:bg-white hover:text-[#0B1D33] transition">Ver Instagram →</a>
            </div>
          </div>

          <div className="relative bg-white p-4 sm:p-6">
            <div className="rounded-[20px] overflow-hidden relative h-[380px] sm:h-[460px] bg-[#F8F5F0] border">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=60" alt="Santos" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D33]/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-xl border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-extrabold text-[#0B1D33]">Alberto Guijen</div>
                    <div className="text-xs text-stone-500 font-semibold">CRECI 329104 • Corretor e Avaliador</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-[#0B1D33]">⭐ 5.0</div>
                    <div className="text-[11px] text-stone-500">Santos/SP</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-3 text-center">
                  <div className="bg-[#F8F5F0] rounded-xl py-2 border"><div className="font-extrabold text-[#0B1D33] text-sm">Santos</div><div className="text-[10px] text-stone-500 font-bold">e região</div></div>
                  <div className="bg-[#F8F5F0] rounded-xl py-2 border"><div className="font-extrabold text-[#0B1D33] text-sm">Morar</div><div className="text-[10px] text-stone-500 font-bold">ou investir</div></div>
                  <div className="bg-emerald-50 rounded-xl py-2 border border-emerald-200"><div className="font-extrabold text-emerald-700 text-sm">WhatsApp</div><div className="text-[10px] text-emerald-600 font-bold">resposta rápida</div></div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {["Macuco", "Gonzaga", "Ponta da Praia", "Boqueirão", "Embaré"].map(b=>(
                <span key={b} className="bg-[#F8F5F0] border border-stone-200 text-[#0B1D33] text-xs font-bold px-3 py-1.5 rounded-full">📍 {b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SIMULAÇÃO */}
      <section id="simulacao" className="max-w-[1240px] mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="bg-white rounded-[24px] border border-stone-200 p-6 sm:p-8 shadow-sm">
            <div className="text-xs font-extrabold tracking-widest text-[#C5A880]">SIMULAÇÃO EM MINUTOS</div>
            <h2 className="text-[26px] sm:text-[30px] font-extrabold text-[#0B1D33] leading-none mt-2" style={{ fontFamily: 'Playfair Display, serif' }}>Quanto fica a entrada e a parcela para sua renda?</h2>
            <p className="text-stone-500 font-medium mt-2">Preencha e eu te mando no WhatsApp com cálculo via MCMV + FGTS quando possível.</p>

            <form onSubmit={handleSimulacao} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-extrabold text-[#0B1D33] tracking-wide">IMÓVEL DE INTERESSE</label>
                <select value={sim.imovel} onChange={e=>setSim({...sim, imovel: e.target.value})} className="w-full mt-1.5 bg-[#F8F5F0] border border-stone-200 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#0B1D33] outline-none focus:border-[#C5A880]">
                  <option>Residencial Ilhabela - R$ 385.000 (Macuco - MCMV)</option>
                  <option>Estúdio Gonzaga - R$ 330.000 (1 quadra da praia)</option>
                  <option>Ponta da Praia 105m² - R$ 550.000 (Cód 8020)</option>
                  <option>Quero avaliar outro imóvel / meu imóvel</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-extrabold text-[#0B1D33]">RENDA FAMILIAR (R$)</label>
                  <input value={sim.renda} onChange={e=>setSim({...sim, renda: e.target.value})} placeholder="Ex: 6000" inputMode="numeric" className="w-full mt-1.5 bg-[#F8F5F0] border border-stone-200 rounded-xl px-4 py-3.5 text-sm font-semibold outline-none focus:border-[#C5A880]" />
                </div>
                <div>
                  <label className="text-xs font-extrabold text-[#0B1D33]">ENTRADA DISPONÍVEL (R$)</label>
                  <input value={sim.entrada} onChange={e=>setSim({...sim, entrada: e.target.value})} placeholder="Ex: 30000" inputMode="numeric" className="w-full mt-1.5 bg-[#F8F5F0] border border-stone-200 rounded-xl px-4 py-3.5 text-sm font-semibold outline-none focus:border-[#C5A880]" />
                </div>
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#0B1D33]">VAI USAR FGTS?</label>
                <div className="flex gap-2 mt-1.5">
                  {["sim","não","não tenho"].map(o=>(
                    <button key={o} type="button" onClick={()=>setSim({...sim, fgts: o})} className={`flex-1 py-3 rounded-xl font-bold text-sm border ${sim.fgts===o ? 'bg-[#0B1D33] text-white border-[#0B1D33]' : 'bg-[#F8F5F0] text-stone-600 border-stone-200'}`}>{o.toUpperCase()}</button>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-extrabold text-base shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2">📲 Receber simulação no WhatsApp →</button>
              <div className="text-xs text-stone-400 text-center font-medium">Sem compromisso • Resposta rápida • Análise sujeita a aprovação de crédito</div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-[#0B1D33] text-white rounded-[24px] p-6 sm:p-8">
              <h3 className="font-extrabold text-xl leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>Por que comprar com o Alberto?</h3>
              <ul className="mt-4 space-y-3">
                {[
                  "Avaliação justa e sem enrolação - te falo o preço real de mercado.",
                  "Simulação MCMV + FGTS na hora, com entrada e parcela estimadas.",
                  "Visão de investidor: te mostro o potencial de aluguel e Airbnb.",
                  "Acompanhamento do primeiro contato até as chaves.",
                ].map(t=>(
                  <li key={t} className="flex gap-2 text-sm text-white/90 leading-relaxed"><span className="text-[#C5A880] font-bold">✓</span> {t}</li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-2 mt-6">
                <div className="bg-white/10 border border-white/15 rounded-xl p-3 text-center"><div className="font-extrabold">🏦</div><div className="text-xs font-bold mt-1">MCMV</div></div>
                <div className="bg-white/10 border border-white/15 rounded-xl p-3 text-center"><div className="font-extrabold">💵</div><div className="text-xs font-bold mt-1">FGTS</div></div>
                <div className="bg-white/10 border border-white/15 rounded-xl p-3 text-center"><div className="font-extrabold">📄</div><div className="text-xs font-bold mt-1">CRECI 329104</div></div>
              </div>
            </div>

            <div id="contato" className="bg-white rounded-[24px] border border-stone-200 p-6 shadow-sm">
              <h3 className="font-extrabold text-[#0B1D33] text-lg">Fale direto comigo</h3>
              <p className="text-sm text-stone-500 font-medium mt-1">Atendo Santos e região • Resposta rápida no WhatsApp e Instagram.</p>
              <div className="mt-4 grid gap-3">
                <a href={WHATSAPP_LINK("Olá Alberto! Quero falar sobre um imóvel.")} target="_blank" className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl font-bold transition">
                  <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">💬</span>
                  <div>
                    <div className="leading-none">WhatsApp</div>
                    <div className="text-xs opacity-90 font-semibold">Clique para conversar agora</div>
                  </div>
                  <span className="ml-auto">↗</span>
                </a>
                <a href={INSTAGRAM} target="_blank" className="flex items-center gap-3 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 text-white p-4 rounded-2xl font-bold">
                  <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">📸</span>
                  <div>
                    <div className="leading-none">Instagram</div>
                    <div className="text-xs opacity-90 font-semibold">@albertoguijencorretor • 1.9k</div>
                  </div>
                  <span className="ml-auto">↗</span>
                </a>
                <div className="bg-[#F8F5F0] border border-stone-200 rounded-2xl p-4 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#0B1D33] text-[#C5A880] flex items-center justify-center font-extrabold text-xs">CRECI</span>
                  <div>
                    <div className="font-extrabold text-[#0B1D33] text-sm leading-none">329104</div>
                    <div className="text-xs text-stone-500 font-semibold">Corretor e Avaliador • Santos/SP</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-stone-400 font-medium mt-3 text-center">📍 Santos • Macuco • Gonzaga • Ponta da Praia • Região</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-[1240px] mx-auto px-4 pb-8">
        <div className="bg-gradient-to-br from-[#0B1D33] to-[#132E4D] rounded-[24px] p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 text-white border border-white/10">
          <div>
            <h3 className="text-2xl font-extrabold leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>Pronto para conhecer seu próximo imóvel?</h3>
            <p className="text-white/70 font-medium mt-1">Me chama no WhatsApp e eu te mando fotos, vídeos e a melhor condição.</p>
          </div>
          <a href={WHATSAPP_LINK("Olá Alberto! Vi seu site e quero agendar uma visita em Santos.")} target="_blank" className="bg-[#C5A880] hover:bg-[#A88B62] text-[#0B1D33] px-7 py-4 rounded-full font-extrabold whitespace-nowrap shadow">Agendar visita no WhatsApp →</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B1D33] text-[#C5A880] flex items-center justify-center font-extrabold">AG</div>
            <div>
              <div className="font-extrabold text-[#0B1D33] leading-none">Alberto Guijen</div>
              <div className="text-xs text-stone-500 font-semibold">Corretor de Imóveis • CRECI 329104 • Santos e região</div>
            </div>
          </div>
          <div className="text-xs text-stone-400 font-medium text-center md:text-right">
            © {new Date().getFullYear()} Alberto Guijen. Todos os direitos reservados.<br />
            Imóveis para morar ou investir • Avaliador • MCMV • FGTS • Airbnb
          </div>
        </div>
      </footer>

      {/* FLOAT WHATSAPP */}
      <a href={WHATSAPP_LINK("Olá Alberto! Vim pelo seu site e quero falar sobre imóveis em Santos.")} target="_blank" aria-label="WhatsApp" className="fixed bottom-5 right-5 w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-600/30 flex items-center justify-center text-2xl z-40 hover:scale-105 transition">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M19.05 4.94A9.82 9.82 0 0 0 12 2C6.48 2 2 6.48 2 12a9.86 9.86 0 0 0 1.46 5.13L2 22l5.02-1.32A9.82 9.82 0 0 0 12 22c5.52 0 10-4.48 10-10a9.82 9.82 0 0 0-2.95-7.06M12 20a8 8 0 0 1-4.08-1.11l-.29-.17-2.98.78.79-2.9-.19-.3A8 8 0 0 1 12 4a8 8 0 0 1 8 8 8 8 0 0 1-8 8m6.49-5.98c-.35-.18-2.08-1.03-2.4-1.15-.32-.12-.55-.18-.78.18-.23.35-.9 1.15-1.1 1.39-.2.23-.4.26-.75.09-.35-.18-1.47-.54-2.8-1.73-1.04-.92-1.74-2.06-1.94-2.41-.2-.35-.02-.54.15-.71.15-.15.35-.4.52-.6.17-.2.23-.35.35-.58.12-.23.06-.43-.03-.6-.09-.18-.78-1.88-1.07-2.57-.28-.68-.57-.59-.78-.6l-.67-.01c-.23 0-.6.09-.92.43-.32.35-1.21 1.18-1.21 2.88s1.24 3.34 1.41 3.57c.17.23 2.44 3.72 5.91 5.22.83.36 1.47.57 1.97.73.83.26 1.58.22 2.17.14.66-.1 2.08-.85 2.37-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.23-.67-.41"/></svg>
      </a>
    </div>
  )
}
