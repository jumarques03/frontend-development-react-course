import { useState, useEffect } from 'react';

function Cronometro() {
  const [segundos, setSegundos] = useState(0);
  const [ativo, setAtivo] = useState(false);

  // TODO: useEffect que cria o setInterval quando "ativo" for true,
  // e limpa o interval (cleanup) quando "ativo" mudar pra false ou o componente desmontar
  useEffect(() => {
    // TODO
    return () => {
      // TODO
    };
  }, [ativo]);

  function formatarTempo(totalSegundos) {
    const min = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
    const seg = String(totalSegundos % 60).padStart(2, '0');
    return `${min}:${seg}`;
  }

  return (
    <div className="border-t border-slate-200 pt-4 flex flex-col items-center gap-3">
      <span className="text-2xl font-mono text-slate-800">{formatarTempo(segundos)}</span>
      <button
        onClick={() => setAtivo(!ativo)}
        className={`text-sm px-4 py-2 rounded-md text-white transition ${
          ativo ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-600 hover:bg-emerald-700'
        }`}
      >
        {ativo ? 'Pausar' : 'Iniciar'}
      </button>
    </div>
  );
}

export default Cronometro;