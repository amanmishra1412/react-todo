import React, { useContext, useState } from "react";
import { TaskDataContext } from "../context/TaskContext";
import Swal from "sweetalert2";

const AddTask = () => {
    const [tasks, setTasks] = useContext(TaskDataContext);

    const [task, setTask] = useState("");

    const handleForm = (e) => {
        e.preventDefault();

        if (!task) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Task cannot be empty!",
            });
            return;
        }

        const newTask = {
            active: true,
            id: tasks.length + 1,
            task,
            complete: false,
        };

        setTasks([...tasks, newTask]);

        setTask("");
    };
    return (
        <div className="mt-5">
            <form
                onSubmit={(e) => {
                    handleForm(e);
                }}
            >
                <input
                    value={task}
                    onChange={(e) => {
                        setTask(e.target.value);
                    }}
                    type="text"
                    placeholder="Enter New Task"
                    className="bg-white p-2 outline-0 text-black rounded-l-2xl"
                />
                <button className="bg-cyan-500 text-white p-2 rounded-r-2xl hover:bg-cyan-600 cursor-pointer">
                    Add Task
                </button>
            </form>
        </div>
    );
};

export default AddTask;
