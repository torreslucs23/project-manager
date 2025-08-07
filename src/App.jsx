import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectSidebar from "./components/ProjectSidebar";
import { useState } from "react";
import Selectedproject from "./components/SelectedProject";
function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  function addTask(text) {
    setProjectState((prevState) => {
      const taskId = Math.random();
      const newTask = (() => {
        return {
          id: taskId,
          text: text,
          projectId: prevState.selectedProjectId,
        };
      })();
      return {
        ...prevState,
        tasks: [newTask, ...prevState.tasks],
      };
    });
  }

  function deleteTask(taskId) {
    console.log("aquio");
    
     setProjectState((prevState) => {
      return {
        ...prevState,
        tasks: prevState.tasks.filter(
          (task) => task.id !== taskId
        ),
      };
    });
  }

  function handleSelectProject(projectId) {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: projectId,
      };
    });
  }

  function handleAddProject(projectData) {
    setProjectState((prevState) => {
      const projectId = Math.random();
      const newProject = {
        ...projectData,
        id: projectId,
      };
      return {
        ...prevState,
        selectedProjectId: undefined,
        projects: [...prevState.projects, newProject],
      };
    });
  }

  function handleStartAddProject() {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: null,
      };
    });
  }

  function handleCancelAddProject() {
    setProjectState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: undefined,
      };
    });
  }

  function handleDeleteProject(projectId) {
    setProjectState((prevState) => {
      return {
        ...prevState,
        projects: prevState.projects.filter(
          (project) => project.id !== projectId
        ),
        selectedProjectId: undefined,
      };
    });
  }

  console.log(projectState);

  let selectedProject = projectState.projects.find(
    (project) => project.id === projectState.selectedProjectId
  );

  let content = (
    <Selectedproject
      onDelete={handleDeleteProject}
      project={selectedProject}
      onAddTask={addTask}
      onDeleteTask={deleteTask}
      tasks={projectState.tasks.filter(
        (task) => task.projectId === projectState.selectedProjectId
      )}
    />
  );

  if (projectState.selectedProjectId === null) {
    content = (
      <NewProject onCancel={handleCancelAddProject} onAdd={handleAddProject} />
    );
  } else if (projectState.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
  }
  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSidebar
          selectedProjectId={projectState.selectedProjectId}
          onSelectProject={handleSelectProject}
          onStartAddProject={handleStartAddProject}
          projects={projectState.projects}
        />
        {/* <NewProject /> */}
        {content}
      </main>
    </>
  );
}

export default App;
