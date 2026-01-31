export default function ButtonNewProject({ onAddProject, text }) {
    return (
        <button 
            className="px-2 py-2 text-xs md:text-base rounded-md bg-black text-stone-400 hover:bg-stone-600 hover:text-stone-100"
            onClick={() => onAddProject(true)}
        >
            {text}
        </button>
    );
}