export default function HeaderProject({ project, onDeleteProject }) {

    return (
        <div className="w-full border-b-2 border-stone-300 flex flex-col gap-2 pb-6">
            <div className="flex flex-row justify-between items-center">
                <h1 className="text-4xl font-bold text-stone-600">
                    {project.name}
                </h1>
                <button className="hover:text-red-500" onClick={onDeleteProject}>Delete</button>
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="text-sm text-stone-400">
                    Due: {project.dueDate}
                </h3>
                <div className="text-sm text-stone-800 space-y-3 flex flex-col gap-2">
                    {project.description
                        .match(/[^.!?]+[.!?]/g)
                        ?.map((sentence, index) => (
                            <p key={index}>{sentence.trim()}</p>
                        ))}
                </div>
            </div>

        </div>
    );

}