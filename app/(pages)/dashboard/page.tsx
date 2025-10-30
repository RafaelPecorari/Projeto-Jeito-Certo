'use client';

import { useState } from 'react';

type Card = {
  id: string;
  title: string;
  description: string;
  column: 'todo' | 'inProgress' | 'validation' | 'launched';
};

// Componente EditModal (mesmo código anterior)
const EditModal = ({ editingCard, editForm, setEditForm, onSave, onCancel }: {
  editingCard: Card | null;
  editForm: { title: string; description: string };
  setEditForm: (form: { title: string; description: string }) => void;
  onSave: () => void;
  onCancel: () => void;
}) => {
  if (!editingCard) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Editar Card</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Título
            </label>
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500"
              placeholder="Digite o título"
              autoFocus
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-800 mb-1">
              Descrição
            </label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 placeholder-gray-500"
              placeholder="Digite a descrição"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 hover:text-gray-900 transition font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

// Componente de Card
const CardComponent = ({ card, onEdit, onDelete, onMove }: {
  card: Card;
  onEdit: (card: Card) => void;
  onDelete: (cardId: string) => void;
  onMove: (cardId: string, newColumn: Card['column']) => void;
}) => (
  <div className="group relative">
    <div 
      className={`
        rounded-xl p-4 hover:shadow-md transition cursor-pointer border-2
        ${card.column === 'todo' ? 'bg-blue-50 border-blue-200' : ''}
        ${card.column === 'inProgress' ? 'bg-yellow-50 border-yellow-200' : ''}
        ${card.column === 'validation' ? 'bg-purple-50 border-purple-200' : ''}
        ${card.column === 'launched' ? 'bg-green-50 border-green-200' : ''}
      `}
      onClick={() => onEdit(card)}
    >
      <h3 className="font-semibold text-gray-800 text-lg">{card.title}</h3>
      <p className="text-gray-600 mt-2">{card.description}</p>
      
      {/* Botões de ação */}
      <div className="flex justify-between mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
          className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
        >
          Excluir
        </button>
        
        <div className="flex space-x-1">
          {card.column !== 'todo' && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const prevColumn = 
                  card.column === 'inProgress' ? 'todo' :
                  card.column === 'validation' ? 'inProgress' : 'validation';
                onMove(card.id, prevColumn);
              }}
              className="text-xs bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600 transition"
            >
              ←
            </button>
          )}
          
          {card.column !== 'launched' && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                const nextColumn = 
                  card.column === 'todo' ? 'inProgress' :
                  card.column === 'inProgress' ? 'validation' : 'launched';
                onMove(card.id, nextColumn);
              }}
              className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 transition"
            >
              →
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default function ProjectPage() {
  const [cards, setCards] = useState<Card[]>([
    {
      id: '1',
      title: 'Design Homepage',
      description: 'Criar layout da página inicial',
      column: 'todo'
    },
    {
      id: '2',
      title: 'API Integration',
      description: 'Integrar com backend REST',
      column: 'inProgress'
    },
    {
      id: '3',
      title: 'User Testing',
      description: 'Testar com usuários reais',
      column: 'validation'
    },
    {
      id: '4',
      title: 'Launch V1.0',
      description: 'Lançar primeira versão',
      column: 'launched'
    },
  ]);

  const [editingCard, setEditingCard] = useState<Card | null>(null);
  const [editForm, setEditForm] = useState({ title: '', description: '' });

  // Função para mover card entre colunas
  const moveCard = (cardId: string, newColumn: Card['column']) => {
    setCards(prevCards => 
      prevCards.map(card => 
        card.id === cardId ? { ...card, column: newColumn } : card
      )
    );
  };

  // Função para iniciar edição
  const startEditing = (card: Card) => {
    setEditingCard(card);
    setEditForm({ title: card.title, description: card.description });
  };

  // Função para salvar edição
  const saveEdit = () => {
    if (editingCard) {
      setCards(prevCards =>
        prevCards.map(card =>
          card.id === editingCard.id
            ? { ...card, title: editForm.title, description: editForm.description }
            : card
        )
      );
      setEditingCard(null);
      setEditForm({ title: '', description: '' });
    }
  };

  // Função para cancelar edição
  const cancelEdit = () => {
    setEditingCard(null);
    setEditForm({ title: '', description: '' });
  };

  // Função para adicionar novo card
  const addNewCard = (column: Card['column']) => {
    const newCard: Card = {
      id: Date.now().toString(),
      title: 'Nova Tarefa',
      description: 'Clique para editar esta descrição',
      column: column
    };
    setCards(prev => [...prev, newCard]);
  };

  // Função para deletar card
  const deleteCard = (cardId: string) => {
    setCards(prevCards => prevCards.filter(card => card.id !== cardId));
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* COLUNA TO DO */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">To Do</h2>
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                {cards.filter(card => card.column === 'todo').length}
              </span>
            </div>
            
            <div className="space-y-4">
              {cards.filter(card => card.column === 'todo').map(card => (
                <CardComponent 
                  key={card.id} 
                  card={card}
                  onEdit={startEditing}
                  onDelete={deleteCard}
                  onMove={moveCard}
                />
              ))}
              
              <button 
                onClick={() => addNewCard('todo')}
                className="w-full bg-blue-500/20 text-blue-700 py-3 rounded-xl hover:bg-blue-500/30 transition font-medium border border-blue-300/50"
              >
                + Adicionar Card
              </button>
            </div>
          </div>

          {/* COLUNA IN PROGRESS */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">In Progress</h2>
              <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                {cards.filter(card => card.column === 'inProgress').length}
              </span>
            </div>
            
            <div className="space-y-4">
              {cards.filter(card => card.column === 'inProgress').map(card => (
                <CardComponent 
                  key={card.id} 
                  card={card}
                  onEdit={startEditing}
                  onDelete={deleteCard}
                  onMove={moveCard}
                />
              ))}
              
              <button 
                onClick={() => addNewCard('inProgress')}
                className="w-full bg-yellow-500/20 text-yellow-700 py-3 rounded-xl hover:bg-yellow-500/30 transition font-medium border border-yellow-300/50"
              >
                + Adicionar Card
              </button>
            </div>
          </div>

          {/* COLUNA VALIDATION */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Validation</h2>
              <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                {cards.filter(card => card.column === 'validation').length}
              </span>
            </div>
            
            <div className="space-y-4">
              {cards.filter(card => card.column === 'validation').map(card => (
                <CardComponent 
                  key={card.id} 
                  card={card}
                  onEdit={startEditing}
                  onDelete={deleteCard}
                  onMove={moveCard}
                />
              ))}
              
              <button 
                onClick={() => addNewCard('validation')}
                className="w-full bg-purple-500/20 text-purple-700 py-3 rounded-xl hover:bg-purple-500/30 transition font-medium border border-purple-300/50"
              >
                + Adicionar Card
              </button>
            </div>
          </div>

          {/* COLUNA LAUNCHED */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Launched</h2>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow">
                {cards.filter(card => card.column === 'launched').length}
              </span>
            </div>
            
            <div className="space-y-4">
              {cards.filter(card => card.column === 'launched').map(card => (
                <CardComponent 
                  key={card.id} 
                  card={card}
                  onEdit={startEditing}
                  onDelete={deleteCard}
                  onMove={moveCard}
                />
              ))}
              
              <button 
                onClick={() => addNewCard('launched')}
                className="w-full bg-green-500/20 text-green-700 py-3 rounded-xl hover:bg-green-500/30 transition font-medium border border-green-300/50"
              >
                + Adicionar Card
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modal de Edição */}
      <EditModal
        editingCard={editingCard}
        editForm={editForm}
        setEditForm={setEditForm}
        onSave={saveEdit}
        onCancel={cancelEdit}
      />
    </div>
  );
}