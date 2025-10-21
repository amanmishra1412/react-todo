import React, { useContext } from "react";
import { TaskDataContext } from "../context/TaskContext";
import Swal from "sweetalert2";

const AllTask = (props) => {
    // console.log(props);
    const [tasks, setTasks] = useContext(TaskDataContext);

    const clickBtn = (e) => {
        let val = e;
        let arr = [...tasks];

        let newArr = arr.filter((_, i) => i !== val);
        // console.log(arr);
        setTasks(newArr);
        Swal.fire({
            icon: "success",
            title: "Delete",
            timer: 1500,
            showConfirmButton: false,
        });
    };

    return (
        <div className="bg-white mt-5 text-black p-2 w-68 flex justify-between items-center rounded-2xl h-10">
            <span className="ms-3">{props.text}</span>
            <div>
                <i
                    onClick={() => {
                        clickBtn(props.id);
                    }}
                    className="ri-delete-bin-fill ms-2 bg-red-400 p-1 rounded-full cursor-pointer hover:bg-red-500 hover:text-white ease-linear duration-300"
                    title="Delete"
                ></i>
            </div>
        </div>
    );
};

export default AllTask;
