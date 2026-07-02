import ItemTarefa from './ItemTarefa';

function ListaTarefas({ tarefas, onToggle, onRemover }) {
  // TODO: se "tarefas" estiver vazio, mostrar uma mensagem tipo "Nenhuma tarefa ainda"

  return (
    <ul className="flex flex-col gap-2">
      {tarefas.map((tarefa) => (
        <ItemTarefa
          key={tarefa.id}
          id={tarefa.id}
          texto={tarefa.texto}
          concluida={tarefa.concluida}
          onToggle={onToggle}
          onRemover={onRemover}
        />
      ))}
    </ul>
  );
}

export default ListaTarefas;