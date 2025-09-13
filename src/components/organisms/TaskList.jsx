// Componente Organism: TaskList
import TaskItem from '../molecules/TaskItem';

export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <ul>
      {tasks.map((task, idx) => (
        <TaskItem
          key={idx}
          text={task.text}
          completed={task.completed}
          onToggle={() => onToggle(idx)}
          onDelete={() => onDelete(idx)}
        />
      ))}
    </ul>
  );
}
