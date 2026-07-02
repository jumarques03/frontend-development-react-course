import { useState } from 'react';

function FormularioTarefa({ onAdicionar }) {
  const [texto, setTexto] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: validar que o texto não está vazio
    // TODO: chamar onAdicionar passando o texto
    // TODO: limpar o input depois de adicionar
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nova tarefa..."
        className="flex-1 border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <button
        type="submit"
        className="bg-slate-800 text-white text-sm px-4 py-2 rounded-md hover:bg-slate-700 transition"
      >
        Adicionar
      </button>
    </form>
  );
}

export default FormularioTarefa;