import { useState } from "react";
import Menu from "./components/Menu";
import ButtonNewProject from "./components/ButtonNewProject";
import CreateProject from "./components/CreateProject";
import Project from "./components/Project/Project";

/**const projects = [
]; **/

function App() {

  const [projects, setProjects] = useState([{
    name: "Project Alpha",
    description: "This is the first project.",
    dueDate: "2024-12-31",
    tasks: [{
      description: "Initial task for Project Alpha",
      completed: false
    }]
  },
  {
    name: "Project Beta",
    description: "This is the second project. THIS IS A LONG DESCRIPTION TO TEST THE LAYOUT OF THE PROJECT DISPLAY COMPONENT.",
    dueDate: "2025-01-15",
    tasks: [{
      description: "Initial task for Project Beta",
      completed: true
    }]
  },
  {
    name: "Project Gamma",
    description: "This is the third project.",
    dueDate: "2025-02-28",
    tasks: [{
      description: "Initial task for Project Gamma",
      completed: false
    }]
  }]);

  const [selectedProject, setSelectedProject] = useState({
    name: "",
    description: "",
    dueDate: "",
    tasks: []
  });
  const [addProject, setAddProject] = useState(false);

  function handleSelectProject(project) {
    setSelectedProject(project);
  }

  function handleAddProject(projectData) {
    const newProject = {
      name: projectData.title,
      description: projectData.description,
      dueDate: projectData.dueDate,
      tasks: []
    };

    setProjects(prevProjects => [...prevProjects, newProject]);
    setAddProject(false);
  }

  function handleAddTask(taskDescription) {
    setProjects(prevProjects => {
      const projectIndex = prevProjects.findIndex(p => p.name === selectedProject.name);
      if (projectIndex === -1) return prevProjects;
      const updatedProjects = [...prevProjects];
      const newTask = {
        description: taskDescription,
        completed: false
      };
      updatedProjects[projectIndex] = {
        ...updatedProjects[projectIndex],
        tasks: [...updatedProjects[projectIndex].tasks, newTask]
      };
      setSelectedProject(updatedProjects[projectIndex]);
      return updatedProjects;
    });
  }

  function handleClearTask(taskIndex) {
    setProjects(prevProjects => {
      const projectIndex = prevProjects.findIndex(p => p.name === selectedProject.name);
      if (projectIndex === -1) return prevProjects;
      const updatedProjects = [...prevProjects];
      updatedProjects[projectIndex] = {
        ...updatedProjects[projectIndex],
        tasks: updatedProjects[projectIndex].tasks.filter((_, index) => index !== taskIndex)
      };
      setSelectedProject(updatedProjects[projectIndex]);
      return updatedProjects;
    });
  }

  function handleDeleteProject() {
    setProjects(prevProjects => prevProjects.filter(p => p.name !== selectedProject.name));
    setSelectedProject({
      name: "",
      description: "",
      dueDate: "",
      tasks: []
    });
  }

  return (
    <>
      <div className="h-screen w-screen flex justify-start bg-stone-100 pt-8">
        <Menu
          projectsList={projects}
          onSelectProject={handleSelectProject}
          selectedProject={selectedProject}
          onAddProject={(resp) => setAddProject(resp)}
        />
        <div className="pt-10 pr-20 w-full flex justify-start pl-10">
          {selectedProject.name != "" && !addProject && (
            <Project project={selectedProject} onAddTask={handleAddTask} onClearTask={handleClearTask} onDeleteProject={handleDeleteProject} />
          )}
          {projects.length === 0 || selectedProject.name === "" && (
            <div className="w-2/3 p-16 flex flex-col items-center justify-center gap-4">
              <img src="src\assets\no-projects.png" alt="No projects" width={100} height={100} />
              <h1 className="text-2xl text-black font-bold">No Project Selected</h1>
              <p className="text-stone-600 mb-8">Select a project or get started with a new one.</p>
              <ButtonNewProject onAddProject={(resp) => setAddProject(resp)} text="Create new project" />
            </div>

          )}
          {addProject && (
            <CreateProject onCancel={() => setAddProject(false)} onSave={handleAddProject} />
          )}
        </div>

      </div>
    </>
  );
}

export default App;
