'use client';

import { useState, useTransition } from 'react';
import { deleteTaskAction, updateTaskAction } from '@/actions/taskActions';
import type { Task } from '@/types/task';

type Filter = 'all' | 'pending' | 'completed';

export default function TaskList({ tasks }: { tasks: Task[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [feedbackError, setFeedbackError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filter === 'all' ||
      (filter === 'pending' && !task.isCompleted) ||
      (filter === 'completed' && task.isCompleted);

    const term = search.toLowerCase().trim();
    const matchesSearch =
      !term ||
      task.title.toLowerCase().includes(term) ||
      (task.description && task.description.toLowerCase().includes(term));

    return matchesStatus && matchesSearch;
  });

  function startEdit(task: Task) {
    setFeedbackError(null);
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || '');
  }

  function handleSaveEdit(id: string) {
    if (editTitle.trim().length < 3) {
      setFeedbackError('O título precisa ter pelo menos 3 caracteres.');
      return;
    }
    setFeedbackError(null);

    startTransition(async () => {
      const result = await updateTaskAction(id, {
        title: editTitle.trim(),
        description: editDescription.trim(),
      });
      if (result.error) {
        setFeedbackError(result.error);
      } else {
        setEditingId(null);
      }
    });
  }

  function handleToggle(task: Task) {
    setFeedbackError(null);
    startTransition(async () => {
      const result = await updateTaskAction(task._id, {
        isCompleted: !task.isCompleted,
      });
      if (result.error) setFeedbackError(result.error);
    });
  }

  function handleDelete(id: string) {
    setFeedbackError(null);
    startTransition(async () => {
      const result = await deleteTaskAction(id);
      if (result.error) setFeedbackError(result.error);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {(
            [
              { key: 'all', label: 'Todas' },
              { key: 'pending', label: 'Pendentes' },
              { key: 'completed', label: 'Concluídas' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition cursor-pointer ${
                filter === item.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar tarefa..."
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none sm:w-64"
        />
      </div>

      {feedbackError && (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {feedbackError}
        </div>
      )}

      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Nenhuma tarefa encontrada para este filtro.
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredTasks.map((task) => {
            const isEditing = editingId === task._id;

            return (
              <li
                key={task._id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      placeholder="Descrição (opcional)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleSaveEdit(task._id)}
                        className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
                      >
                        Salvar
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={task.isCompleted}
                        disabled={isPending}
                        onChange={() => handleToggle(task)}
                        aria-label={`Marcar ${task.title} como concluída`}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 cursor-pointer"
                      />
                      <div>
                        <h3
                          className={`font-medium ${
                            task.isCompleted
                              ? 'text-slate-400 line-through'
                              : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </h3>
                        {task.description && (
                          <p className="mt-0.5 text-sm text-slate-600">{task.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => startEdit(task)}
                        className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleDelete(task._id)}
                        className="rounded-lg border border-red-200 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}