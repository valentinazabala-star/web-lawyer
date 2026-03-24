import React, { useState } from 'react';
import { Icon } from './components/Icon';
import { Logo } from './components/Logo';
import { AIAssistant } from './components/AIAssistant';
import { PRACTICE_AREAS } from './constants';

function App() {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const profileImageUrl = "https://raw.githubusercontent.com/valenzabala1702/assets-web/main/input_file_0.png";
  const whatsappNumber = "573156918097";
  const email = "danielzabala9747@gmail.com";
  const phoneNumber = "+57 315 691 8097";

  const getWhatsAppLink = (message: string) => {
    const formattedMessage = `Doctor Daniel, ${message}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedMessage)}`;
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 96;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-xl z-50 border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between h-24 items-center">
            <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="hover:opacity-90 transition-all active:scale-95">
              <Logo />
            </a>
            <div className="hidden md:flex items-center gap-10">
              <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="text-slate-500 hover:text-blue-600 font-bold text-xs transition-colors uppercase tracking-widest">Inicio</a>
              <a href="#especialidades" onClick={(e) => scrollToSection(e, 'especialidades')} className="text-slate-500 hover:text-blue-600 font-bold text-xs transition-colors uppercase tracking-widest">Especialidades</a>
              <a href="#perfil-profesional" onClick={(e) => scrollToSection(e, 'perfil-profesional')} className="text-slate-500 hover:text-blue-600 font-bold text-xs transition-colors uppercase tracking-widest">Perfil Profesional</a>
              <a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className="text-slate-500 hover:text-blue-600 font-bold text-xs transition-colors uppercase tracking-widest">Contacto</a>
              <a
                href={getWhatsAppLink("me gustaría realizar una consulta legal online.")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900 text-white px-8 py-3.5 rounded-full font-bold text-xs hover:bg-blue-600 transition-all shadow-xl shadow-blue-900/10 uppercase tracking-widest"
              >
                Consulta Online
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="inicio" className="relative min-h-screen flex items-center bg-mesh overflow-hidden pt-24">
          <div className="absolute inset-0 z-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0)_0%,rgba(15,23,42,1)_100%)]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-10">
                Firma Jurídica Boutique • Colombia
              </div>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-[1] mb-10 tracking-tighter">
                Defensa Legal de <br/><span className="text-blue-500">Excelencia.</span>
              </h1>
              <p className="text-lg text-slate-400 mb-14 leading-relaxed font-light max-w-xl">
                Estrategias jurídicas personalizadas en <span className="text-white font-medium">Derecho Laboral, Administrativo y Civil</span>. Protegemos sus derechos con el rigor técnico que su caso merece.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <a
                  href={getWhatsAppLink("me gustaría agendar una asesoría legal con DZ Asesoría Legal.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-blue-600 text-white px-12 py-5 rounded-full font-bold text-center hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-600/20 uppercase tracking-widest text-xs"
                >
                  Agendar Asesoría
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
                <a href="#especialidades" onClick={(e) => scrollToSection(e, 'especialidades')} className="bg-white/5 backdrop-blur-sm text-white border border-white/10 px-12 py-5 rounded-full font-bold text-center hover:bg-white/10 transition-all uppercase tracking-widest text-xs">
                  Nuestras Áreas
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section id="especialidades" className="py-40 bg-white relative">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-12">
              <div className="max-w-2xl">
                <span className="text-blue-600 font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Especialidades Técnicas</span>
                <h2 className="text-5xl sm:text-6xl font-black text-slate-900 leading-none tracking-tighter">Soluciones Jurídicas de Alto Perfil.</h2>
              </div>
              <div className="lg:w-1/3 border-l-2 border-blue-600 pl-8">
                <p className="text-slate-500 text-base leading-relaxed">
                  Representación experta diseñada bajo los más altos estándares éticos y procesales del derecho colombiano.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRACTICE_AREAS.map((area) => (
                <div key={area.id} className="group relative bg-slate-50 p-12 rounded-[2.5rem] border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-10 shadow-lg group-hover:bg-blue-600 transition-all duration-500">
                      <Icon name={area.icon} className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">{area.title}</h3>
                    <p className="text-slate-500 leading-relaxed mb-10 text-sm">{area.longDescription}</p>
                    <a
                      href={getWhatsAppLink(`tengo una consulta específica sobre el área de ${area.title}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-slate-900 font-bold text-xs uppercase tracking-[0.2em] group/link"
                    >
                      Consultar Caso
                      <div className="w-8 h-[2px] bg-blue-600 group-hover/link:w-12 transition-all"></div>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Professional Profile */}
        <section id="perfil-profesional" className="py-40 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
            <div className="lg:flex items-center gap-32">
              <div className="lg:w-1/2 mb-20 lg:mb-0">
                <div className="relative">
                  <div className="absolute -inset-4 bg-blue-600/20 rounded-[3rem] blur-3xl"></div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-slate-700 bg-slate-800 shadow-3xl">
                    {!imgLoaded && !imgError && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800">
                        <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                    )}
                    <img
                      src={profileImageUrl}
                      alt="Daniel Zabala"
                      className={`w-full h-full object-cover transition-all duration-1000 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => setImgLoaded(true)}
                      onError={() => setImgError(true)}
                    />
                  </div>
                  <div className="absolute -bottom-10 -right-10 bg-blue-600 p-10 rounded-[2rem] shadow-2xl border border-blue-400/20">
                    <p className="text-5xl font-black text-white tracking-tighter" style={{ fontFamily: "'Playfair Display', serif" }}>DZ</p>
                    <p className="text-blue-100 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Director General</p>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <span className="text-blue-400 font-bold tracking-[0.5em] uppercase text-[10px] mb-8 block">Trayectoria & Visión</span>
                <h2 className="text-5xl sm:text-7xl font-black text-white mb-10 leading-[0.9] tracking-tighter">
                  Experiencia que Genera <br/><span className="text-blue-500 italic font-light">Resultados.</span>
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-12 font-light">
                  Como director de <span className="text-white font-medium">DZ Asesoría Legal</span>, mi enfoque se centra en la defensa técnica de alto nivel, especialmente en el ámbito laboral y administrativo, sirviendo como aliado estratégico para la resolución de conflictos complejos.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 mb-16">
                  <div>
                    <h4 className="text-blue-400 font-bold text-[10px] uppercase tracking-widest mb-3">Misión</h4>
                    <p className="text-slate-300 text-sm font-light">Representación jurídica integral basada en la transparencia, la ética y el profundo conocimiento del marco legal colombiano.</p>
                  </div>
                  <div>
                    <h4 className="text-blue-400 font-bold text-[10px] uppercase tracking-widest mb-3">Cobertura</h4>
                    <p className="text-slate-300 text-sm font-light">Presencia física en Cali, Pereira y Manizales. Consultoría y representación en todo el territorio nacional.</p>
                  </div>
                </div>
                <a
                  href={getWhatsAppLink("vi tu perfil profesional y me gustaría contactarte para una asesoría.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 bg-white text-slate-900 px-10 py-5 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all text-xs uppercase tracking-widest"
                >
                  Contactar Directamente
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-40 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-center mb-24">
              <span className="text-blue-600 font-bold uppercase tracking-[0.5em] text-[10px] mb-6 block">Atención Prioritaria</span>
              <h2 className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tighter mb-6">Inicie su Consulta Hoy.</h2>
              <p className="text-slate-500 text-lg font-light">Analizamos su situación jurídica con total confidencialidad.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-inner flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-green-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  <Icon name="whatsapp" className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">Agendar por WhatsApp</h4>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">Atención inmediata y personalizada para su caso.</p>
                <a
                  href={getWhatsAppLink("me gustaría agendar una asesoría legal prioritaria.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto bg-green-500 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-green-600 transition-all shadow-xl shadow-green-200 active:scale-95 uppercase tracking-widest w-full text-center"
                >
                  WhatsApp
                </a>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-inner flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  <Icon name="mail" className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">Correo Electrónico</h4>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">Envíenos sus documentos o consultas formales.</p>
                <a
                  href={`mailto:${email}`}
                  className="mt-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95 uppercase tracking-widest truncate w-full text-center"
                >
                  Enviar Correo
                </a>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-inner flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  <Icon name="phone" className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tight">Línea Telefónica</h4>
                <p className="text-slate-500 text-sm mb-8 leading-relaxed">Llamadas directas para consultas rápidas.</p>
                <a
                  href={`tel:+${whatsappNumber}`}
                  className="mt-auto bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all shadow-xl shadow-slate-200 active:scale-95 uppercase tracking-widest w-full text-center"
                >
                  Llamar Ahora
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-24 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-20">
            <div className="space-y-8">
              <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="hover:opacity-80 transition-opacity inline-block">
                <Logo dark />
              </a>
              <p className="text-slate-500 text-xs leading-loose uppercase tracking-wider">
                Expertos en derecho laboral, restitución de tierras y contratación pública. Representación jurídica de alto nivel en toda Colombia.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-10 text-[10px] uppercase tracking-[0.4em] text-blue-500">Navegación</h4>
              <ul className="space-y-5 text-slate-400 text-xs font-bold uppercase tracking-widest">
                <li><a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#especialidades" onClick={(e) => scrollToSection(e, 'especialidades')} className="hover:text-white transition-colors">Especialidades</a></li>
                <li><a href="#perfil-profesional" onClick={(e) => scrollToSection(e, 'perfil-profesional')} className="hover:text-white transition-colors">Perfil Profesional</a></li>
                <li><a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-10 text-[10px] uppercase tracking-[0.4em] text-blue-500">Sedes Físicas</h4>
              <ul className="space-y-5 text-slate-400 text-xs font-bold uppercase tracking-widest">
                <li><a href="https://www.google.com/maps/search/?api=1&query=Abogados+Cali+Valle+del+Cauca" target="_blank" rel="noopener noreferrer" className="hover:text-white">Cali, Valle</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Abogados+Pereira+Risaralda" target="_blank" rel="noopener noreferrer" className="hover:text-white">Pereira, Risaralda</a></li>
                <li><a href="https://www.google.com/maps/search/?api=1&query=Abogados+Manizales+Caldas" target="_blank" rel="noopener noreferrer" className="hover:text-white">Manizales, Caldas</a></li>
                <li className="text-blue-500/50 pt-2 italic">Atención Nacional</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-10 text-[10px] uppercase tracking-[0.4em] text-blue-500">Contacto Directo</h4>
              <div className="space-y-4">
                <a href={`mailto:${email}`} className="block text-slate-400 hover:text-white transition-colors text-xs font-medium lowercase tracking-normal">{email}</a>
                <a href={`tel:+${whatsappNumber}`} className="block text-slate-400 hover:text-white transition-colors text-xs font-bold tracking-widest">{phoneNumber}</a>
                <div className="flex gap-4 pt-6">
                  <a href="https://www.linkedin.com/in/daniel-zabala-169747250/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                  <a href="https://www.instagram.com/danielzabala97/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-16 text-center">
            <p className="text-slate-600 text-[10px] tracking-[0.4em] uppercase font-bold">
              &copy; {new Date().getFullYear()} DZ ASESORÍA LEGAL • Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      <AIAssistant />
    </div>
  );
}

export default App;
