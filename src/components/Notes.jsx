import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { supabase } from "../../../docs/src/config";

const Notes = () => {
  const [notes, setNotes] = useState([]);

  const [show, setShow] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null); // State for selected task
  const { register, handleSubmit, reset } = useForm();
  const { userData } = useSelector((state) => state.auth);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", userData.id)
        .order("completion_date", { ascending: true });

      if (error) throw error;
      setNotes(data);
    } catch (error) {
      console.error(error);
    }
  };

  const onSubmit = async (data) => {
    try {
      const { error } = await supabase.from("tasks").insert([
        {
          title: data.title,
          description: data.description,
          user_id: userData.id,
          completion_date: data.date,
        },
      ]);

      if (error) throw error;
      toast.success("Task Added");
    } catch (error) {
      console.error(error);
    } finally {
      reset();
      fetchTasks();
    }
  };

  const removeTask = async (id) => {
    try {
      const { error } = await supabase.from("tasks").delete().eq("id", id);

      if (error) throw error;
      toast.success("Task Deleted");
    } catch (error) {
      console.error(error);
    } finally {
      fetchTasks();
      setSelectedTask(null);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-[600px] shadow-md  gap-5 rounded-2xl">
      {/* Sidebar */}
      <div className="bg-white w-full md:w-1/4  rounded-tl-lg rounded-bl-lg h-full flex flex-col">
        <button
          onClick={() => setShow(false)}
          className="bg-indigo-500 text-white mx-auto mt-5 px-4 py-2 rounded-lg shadow-md hover:bg-indigo-600"
        >
          Create New Task
        </button>
        <h1 className="text-sm md:text-2xl text-center px-3 py-4">All Tasks</h1>
        {/* <hr className="bg-black h-0.5" /> */}
        <div className="scrollbar-hidden overflow-auto h-[300px] md:h-[600px] bg-indigo-400 px-2 py-2">
          {notes.map((item, index) => (
            <p
              key={index}
              className="text-black text-center px-4 py-2 border-b-2 border-gray-400 bg-indigo-100 hover:bg-indigo-300 cursor-pointer"
              onClick={() => {
                setSelectedTask(item);
                setShow(true);
              }} // Update selected task
            >
              {item.title}
            </p>
          ))}
        </div>
      </div>

      {/* Main Section */}
      <div className="bg-indigo-400 w-full md:w-3/4 h-full p-6 rounded-md">
        <div className="h-full flex flex-col space-y-6">
          {/* Form Section */}
          {!show && (
            <div>
              <h1 className="text-black text-xl font-bold mb-4">
                Create Your New Task
              </h1>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-6 rounded-lg shadow-md space-y-5"
              >
                {/* Task Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium">
                    Task Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    {...register("title", { required: true })}
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                    placeholder="Enter task title"
                  />
                </div>

                {/* Last Date */}
                <div>
                  <label
                    htmlFor="lastDate"
                    className="block text-sm font-medium"
                  >
                    Last Date to Complete
                  </label>
                  <input
                    id="date"
                    type="date"
                    {...register("date", { required: true })}
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>

                {/* Task Description */}
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium"
                  >
                    Task Description
                  </label>
                  <textarea
                    id="description"
                    {...register("description", { required: true })}
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                    placeholder="Enter task description"
                    rows="5"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600"
                >
                  Add Task
                </button>
              </form>
            </div>
          )}

          {/* Display Task Section */}
          {show && (
            <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col gap-10">
              <h2 className="text-lg font-semibold mb-2">Task Details</h2>
              {selectedTask ? (
                <div className="flex flex-col gap-5 md:justify-between  md:min-h-[400px]">
                  <div className="flex flex-col gap-5 md:justify-between ">
                    <p>
                      <strong>Title:</strong> {selectedTask.title}
                    </p>
                    <p>
                      <strong>Last Date:</strong> {selectedTask.completion_date}
                    </p>
                    <p>
                      <strong>Description:</strong> {selectedTask.description}
                    </p>
                  </div>
                  <button
                    onClick={() => removeTask(selectedTask.id)}
                    className="bg-red-500 py-2 text-white cursor-pointer rounded-xl"
                  >
                    Remove task
                  </button>
                </div>
              ) : (
                <p className="text-gray-500">
                  No task selected. Click a task to view details.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notes;
