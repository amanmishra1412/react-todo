import React, { createContext, useState } from "react";

export const TaskDataContext = createContext();

const TaskContext = ({ children }) => {
    const [tasks, setTasks] = useState([]);

    return (
        <div>
            <TaskDataContext.Provider value={[tasks, setTasks]}>
                {children}
            </TaskDataContext.Provider>
        </div>
    );
};

export default TaskContext;
