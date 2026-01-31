import ButtonNewProject from "./ButtonNewProject";

export default function Menu({ projectsList, onSelectProject, selectedProject, onAddProject }) {

    return (
        <>
            <div className="pt-6 px-0 bg-black rounded-tr-lg rounded-br-lg w-64 h-full flex flex-col">
                <h2 className="p-6 text-white font-bold">YOUR PROJECTS</h2>
                <div className="flex-grow overflow-y-auto pl-6">
                    <ButtonNewProject onAddProject={onAddProject} text="+ Add Project"/>

                    <ul className="flex flex-col gap-4 mt-12">
                        {projectsList && projectsList.map((project, index) => (
                            <li
                                key={index}
                                className={`rounded-md hover:text-white ${selectedProject.name === project.name ? 'text-white' : 'text-stone-400'} cursor-pointer text-xs md:text-base px-2 py-1`}
                                onClick={() => onSelectProject(project)}
                            >
                                {project.name}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </>
    );
}
