import NewTask from "./NewTask";

export default function Tasks({ tasks, onAdd, onDelete }) {
  return (
    <section>
      <h2>Tasks</h2>
      <NewTask onAdd={onAdd} />
      {tasks.length === 0 && <p className="text-stone-400 my-4">This projects does not have any tasks yet.</p>}
      {tasks.length > 0 &&
        <ul>
          {tasks.map((task) =>
            <li className="flex justify-between" key={task.id}>
              <span>{task.text}</span>
              <button onClick={() => onDelete(task.id)} className="text-stone-700 hover:text-red-500">Clear</button>
            </li>)}
        </ul>}
    </section>
  )
}