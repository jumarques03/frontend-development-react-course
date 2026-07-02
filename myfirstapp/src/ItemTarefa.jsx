import React from 'react';

class ItemTarefa extends React.Component {
  // TODO: handler de checkbox — chama this.props.onToggle passando this.props.id
  handleToggle = () => {
    // TODO
  };

  // TODO: handler de remover — chama this.props.onRemover passando this.props.id
  handleRemover = () => {
    // TODO
  };

  render() {
    const { texto, concluida } = this.props;

    return (
      <li className="flex items-center justify-between border border-slate-200 rounded-md px-3 py-2">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={concluida}
            onChange={this.handleToggle}
            className="h-4 w-4"
          />
          {/* TODO: aplicar classe condicional de texto riscado quando concluida for true
              dica: template string ou array de classes, ex:
              className={`text-sm ${concluida ? 'line-through text-slate-400' : 'text-slate-800'}`} */}
          <span className="text-sm">{texto}</span>
        </div>

        <button
          onClick={this.handleRemover}
          className="text-red-500 text-xs hover:text-red-700"
        >
          Remover
        </button>
      </li>
    );
  }
}

export default ItemTarefa;