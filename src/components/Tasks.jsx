import NewTask from "./NewTask";
export default function Tasks({ tasks, onAddTask, onDeleteTask }) {
  return (
    <>
      <section>
        <h2 className="text-2xl font-bold text-stone-700">Tasks</h2>
        <NewTask onAddTask={onAddTask} />

        {tasks.length === 0 && (
          <p className="text-stone-800 my-4">
            This project does not have any tasks yet.
          </p>
        )}
        {tasks.length > 0 && (
          <ul>
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between py-2 border-b border-stone-200"
              >
                <span className="text-stone-600">{task.text}</span>
                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="text-stone-600 hover:text-stone-950"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
