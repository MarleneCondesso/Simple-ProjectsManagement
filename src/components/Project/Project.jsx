import HeaderProject from "./HeaderProject";
import { useState } from "react";

export default function Project({ project, onClearTask, onAddTask, onDeleteProject }) {


    const [newTaskDescription, setNewTaskDescription] = useState("");
    const [searchTerm, setSearchTerm] = useState("");


    function handleAddTask() {
        if (newTaskDescription.trim() === "") return;
        onAddTask(newTaskDescription);
        setNewTaskDescription("");
    }

    return (
        <div className="flex flex-col w-full gap-4">
            <HeaderProject project={project} onDeleteProject={onDeleteProject} />
            <h1 className="text-2xl font-semibold">Tasks</h1>
            {/** ADD TASK */}
            <div className="flex flex-row gap-2">
                <input type="text" placeholder="Add a new task..." className="h-8 p-2 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-blue-800" value={newTaskDescription} onChange={(e) => setNewTaskDescription(e.currentTarget.value)} />
                <button className="px-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={handleAddTask}>Add Task</button>
            </div>
            { /** SEARCH TASKS */}
            <div>
                <input
                    type="text"
                    placeholder="Search tasks..."
                    className="w-full p-2 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600 mb-4"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            {/** TASK LIST */}
            {(() => {
                const filteredTasks = project.tasks.map((task, originalIndex) => ({
                    ...task,
                    originalIndex
                })).filter(task =>
                    task.description.toLowerCase().includes(searchTerm.toLowerCase())
                );
                return filteredTasks.length > 0 ? (
                    <ul className="flex flex-col gap-2 max-h-screen overflow-y-auto pb-4 mb-2">
                        {filteredTasks.map((task, index) => (
                            <div key={index} className="flex justify-between items-center bg-stone-200 rounded-xl gap-10 p-2">
                                <li key={index} className="p-4 w-full">
                                    <p className="text-stone-800">{task.description}</p>
                                    <p className="text-sm text-stone-500">Status: {task.completed ? 'Completed' : 'Pending'}</p>
                                </li>
                                <button className="mr-8 hover:text-red-500" onClick={() => onClearTask(task.originalIndex)}>Clear</button>
                            </div>
                        ))}
                    </ul>
                ) : (
                    <p className="text-stone-600 mt-4">No tasks match your search. Add a new task to get started.</p>
                );
            })()}
        </div>
    );
}