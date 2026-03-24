import React, { useState, useRef, useEffect } from 'react';
import { getLegalAssistantResponse } from '../services/geminiService';
import { Message } from '../types';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: `Cordial saludo. Es un gusto saludarle. Soy su asistente legal virtual de **DZ Asesoría Legal**, la firma boutique liderada por el abogado **Daniel Zabala**.

Estamos a su disposición para brindarle orientación especializada bajo la normativa legal colombiana en las siguientes áreas:

1. **Derecho Laboral:** Casos de despidos, seguridad social y acoso laboral.
2. **Ley de Víctimas y Restitución de Tierras:** Procesos especializados bajo la Ley 1448 de 2011.
3. **Contratación Estatal:** Asesoría en licitaciones y convenios con el Estado.
4. **Derecho Civil:** Sucesiones, contratos y responsabilidad civil.
5. **Derecho de Familia:** Divorcios, procesos de alimentos y más.

Contamos con sedes físicas principales en **Cali, Pereira y Manizales**, aunque brindamos atención y representación jurídica a **nivel nacional**.

¿En qué área legal requiere apoyo o asesoría el día de hoy?

---
**Información Importante:**
* **Asesoría Prioritaria:** Para agendar una cita personalizada, comuníquese directamente a través de nuestro **WhatsApp: +57 3156918097**.
* **Correo electrónico:** danielzabala9747@gmail.com

*Descargo de responsabilidad: Esta respuesta es generada por una Inteligencia Artificial y tiene un carácter puramente informativo y orientativo. No constituye un concepto legal vinculante ni sustituye la asesoría técnica y directa de un abogado titulado.*`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const response = await getLegalAssistantResponse(input);

    setMessages(prev => [...prev, {
      role: 'model',
      text: response || 'Disculpe, no pude procesar su consulta legal en este momento.',
      timestamp: new Date()
    }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 w-80 sm:w-[420px] h-[650px] flex flex-col overflow-hidden mb-6 transition-all duration-500">
          <div className="bg-slate-900 text-white p-8 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-blue-600 rounded-[1rem] flex items-center justify-center font-bold text-base shadow-lg" style={{ fontFamily: "'Playfair Display', serif" }}>DZ</div>
              <div>
                <span className="font-bold text-sm block tracking-tight">Asistente Virtual</span>
                <span className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">DZ Asesoría Legal</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-5 rounded-[1.5rem] text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none whitespace-pre-wrap'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 p-5 rounded-[1.5rem] rounded-bl-none shadow-sm flex gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-8 border-t border-slate-100 bg-white">
            <div className="flex gap-3 bg-slate-100 p-2.5 rounded-[1.5rem] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/10 transition-all border border-transparent focus-within:border-slate-200">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Escriba su consulta legal..."
                className="flex-1 bg-transparent border-none focus:ring-0 px-4 py-2 text-sm text-slate-700 font-medium outline-none"
              />
              <button
                onClick={handleSend}
                className="bg-slate-900 text-white w-12 h-12 rounded-[1rem] flex items-center justify-center hover:bg-blue-600 transition-all shadow-md active:scale-90"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-400 mt-5 uppercase tracking-[0.2em] font-bold">Respuesta Automatizada • DZ Asesoría Legal</p>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group bg-slate-900 text-white px-8 py-5 rounded-full shadow-2xl hover:bg-blue-600 transition-all duration-500 flex items-center gap-4 transform hover:scale-105 active:scale-95 border border-white/5"
      >
        {!isOpen && <span className="text-[10px] font-bold hidden sm:block uppercase tracking-[0.3em]">Consultoría IA</span>}
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500 border-2 border-slate-900"></span>
          </span>
        </div>
      </button>
    </div>
  );
};
