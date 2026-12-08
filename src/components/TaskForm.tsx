import { useRef,useEffect,useState } from 'react';
import type { FormEvent } from 'react';
import type { Priority } from '../api/types';
import { validateTaskForm } from '../lib/tasks';
import type { TaskFormValues } from '../lib/tasks';

const EMPTY_FORM: TaskFormValues = {
  title: '',
  description: '',
  priority: 'MEDIUM',
  dueDate: '',
};

interface TaskFormProps {
  onAddTask: (values: TaskFormValues) => void;
}

export function TaskForm({ onAddTask }: TaskFormProps) {
  const titleRef = useRef<HTMLInputElement>(null);
useEffect(() => { titleRef.current?.focus(); }, []);
  const [values, setValues] = useState<TaskFormValues>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  // Dérivé : recalculé à chaque frappe, pas de useState pour les erreurs
  const errors = validateTaskForm(values);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // empêche le rechargement de la page
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    onAddTask(values);
    setValues(EMPTY_FORM);
    setSubmitted(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="task-form">
      <div className="form-heading">
        <span className="form-plus" aria-hidden="true">+</span>
        <div>
          <h2>Ajouter une tâche</h2>
          <p>Notez la prochaine étape de votre projet.</p>
        </div>
      </div>
      <div className="form-fields">
      <label className="form-field">
        <span>Titre</span>
        <input
          className="form-control"
          value={values.title}
          onChange={(e) => setValues({ ...values, title: e.target.value })}
          placeholder="Ex. Préparer la présentation"
        />
      </label>
      {submitted && errors.title && <p className="form-error" role="alert">{errors.title}</p>}

      <label className="form-field description-field">
        <span>Description <small>(facultatif)</small></span>
        <textarea
          className="form-control"
          value={values.description}
          onChange={(e) => setValues({ ...values, description: e.target.value })}
          placeholder="Ajoutez quelques détails…"
          rows={2}
        />
      </label>

      <label className="form-field">
        <span>Priorité</span>
        <select
          className="form-control"
          value={values.priority}
          onChange={(e) => setValues({ ...values, priority: e.target.value as Priority })}
        >
          <option value="LOW">Basse</option>
          <option value="MEDIUM">Moyenne</option>
          <option value="HIGH">Haute</option>
        </select>
      </label>

      <label className="form-field">
        <span>Échéance <small>(facultatif)</small></span>
        <input
          className="form-control"
          type="date"
          value={values.dueDate}
          onChange={(e) => setValues({ ...values, dueDate: e.target.value })}
        />
      </label>
      {submitted && errors.dueDate && <p className="form-error" role="alert">{errors.dueDate}</p>}

      <button className="add-task-button" type="submit"><span aria-hidden="true">+</span> Ajouter</button>
      </div>
    </form>
  );
}