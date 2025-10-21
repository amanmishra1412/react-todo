import React, { useState, useEffect, useContext } from "react";
import AddTask from "./components/AddTask";
import AllTask from "./components/AllTask";
import { TaskDataContext } from "./context/TaskContext";

const App = () => {
    const [dateTime, setDateTime] = useState("");
    const [tasks] = useContext(TaskDataContext);
    // console.log(tasks);

    useEffect(() => {
        function updateDateTime() {
            const now = new Date();

            // Format date as DD/MM/
            const date = now.toLocaleDateString("en-GB");

            // Format time as HH:MM:SS
            // const time = now.toLocaleTimeString("en-GB");

            setDateTime(`${date}`);
        }

        updateDateTime(); // run once immediately
        // const interval = setInterval(updateDateTime, 1000);

        // return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h1 className="font-medium text-5xl">Todo List</h1>
            <h3>{dateTime}</h3>
            <AddTask />

            <div className="mt-5 h-80 overflow-auto">
                {tasks.map(function (elem, idx) {
                    return <AllTask key={idx} id={idx} text={elem.task} />;
                })}
            </div>
        </div>
    );
};

export default App;
