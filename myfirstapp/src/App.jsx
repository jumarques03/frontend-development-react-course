import { useState, useEffect } from 'react';
import FormularioTarefa from './FormularioTarefa';
import ListaTarefas from './ListaTarefas';
import Cronometro from './Cronometro';

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar React', concluida: false },
  ]);

  // TODO: função que adiciona uma nova tarefa ao array
  // dica: cada tarefa precisa de um id único (Date.now() resolve bem)
  function adicionarTarefa(texto) {
    // TODO
  }

  // TODO: função que alterna o campo "concluida" de uma tarefa específica pelo id
  function alternarConcluida(id) {
    // TODO
  }

  // TODO: função que remove uma tarefa do array pelo id
  function removerTarefa(id) {
    // TODO
  }

  // TODO: useEffect que observa "tarefas" e verifica se ainda existe
  // alguma tarefa não concluída — usado pra decidir se o Cronometro aparece
  useEffect(() => {
    // TODO
  }, [tarefas]);

  const existeTarefaPendente = true; // TODO: substituir pela lógica real

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm p-6 flex flex-col gap-6">
        <h1 className="text-xl font-semibold text-slate-800">Painel de tarefas</h1>

        <FormularioTarefa onAdicionar={adicionarTarefa} />

        <ListaTarefas
          tarefas={tarefas}
          onToggle={alternarConcluida}
          onRemover={removerTarefa}
        />

        {existeTarefaPendente && <Cronometro />}
      </div>
    </div>
  );
}

export default App;