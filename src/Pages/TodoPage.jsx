import React, { useEffect, useReducer, useState } from "react";
import BreadCrumb from "../Components/BreadCrumb";
import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { v4 as uuidv4 } from "uuid";
import DotImg from "../../public/Icons/dots.png";
import ViewImg from "../../public/Icons/view.png";
import DeleteImg from "../../public/Icons/delete.png";
import EditImg from "../../public/Icons/edit.png";

const ACTION_TYPES = {
  ADD_ITEM: "add-item",
  TOGGLE_TASK: "toggle-task",
  SELECT_TASK: "select-task",
  SET_EDIT_TASK: "set-edit-task",
  EDIT_TASK: "edit-task",
  DELETE_TASK: "delete-task",
};

const PRIORITY = ["Low", "Medium", "High"];

const initialState = {
  item: [],
  selectedItem: null,
  isEditing: false,
  editingItem: null,
};

function reducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.ADD_ITEM:
      return { ...state, item: [...state.item, action.payload] };
    case ACTION_TYPES.TOGGLE_TASK:
      return {
        ...state,
        item: state.item.map((curr) =>
          curr.id === action.payload.id
            ? { ...curr, isComplete: !curr.isComplete }
            : curr,
        ),
      };
    case ACTION_TYPES.SELECT_TASK:
      return {
        ...state,
        selectedItem: state.item.find((curr) => curr.id === action.payload),
      };
    case ACTION_TYPES.SET_EDIT_TASK:
      return {
        ...state,
        editingItem: state.item.find((i) => i.id === action.payload),
        isEditing: true,
      };
    case ACTION_TYPES.EDIT_TASK:
      return {
        ...state,
        item: state.item.map((i) =>
          i.id === action.payload.id
            ? {
                ...i,
                fName: action.payload.fName,
                title: action.payload.title,
                taskDetails: action.payload.taskDetails,
                priority: action.payload.priority,
                date: action.payload.taskDate,
              }
            : i,
        ),
        isEditing: false,
        editingItem: null,
      };
    case ACTION_TYPES.DELETE_TASK:
      return {
        ...state,
        item: state.item.filter((curr) => curr.id !== action.payload),
      };
    default:
      return state;
  }
}

function TodoPage() {
  const [{ item, selectedItem, isEditing, editingItem }, dispatch] = useReducer(
    reducer,
    initialState,
  );
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm();

  useEffect(() => {
    if (isEditing && editingItem) {
      reset(editingItem);
    }
  }, [isEditing]);

  const onSubmit = (data) => {
    if (isEditing) {
      dispatch({ type: ACTION_TYPES.EDIT_TASK, payload: data });
    } else {
      dispatch({
        type: ACTION_TYPES.ADD_ITEM,
        payload: {
          id: uuidv4(),
          fName: data.fName,
          title: data.title,
          taskDetails: data.taskDetails,
          priority: data.priority,
          date: data.taskDate,
          isComplete: false,
        },
      });
    }
    reset({
      fName: "",
      title: "",
      taskDetails: "",
      priority: "",
      taskDate: "",
    });
    return;
  };

  const handleViewTask = (id) => {
    dispatch({ type: ACTION_TYPES.SELECT_TASK, payload: id });
    setIsOpen(true);
    return;
  };

  const handleEditTask = (id) => {
    dispatch({ type: ACTION_TYPES.SET_EDIT_TASK, payload: id });
    return;
  };

  return (
    <>
      <div className="mt-24">
        <BreadCrumb data={"Application | Todo"} />

        <div className="grid grid-cols-1 md:grid-cols-2 max-w-7xl mx-auto gap-12 px-6 py-6">
          <div className="bg-gray-200 shadow-md rounded-xl px-6 py-6 md:px-12 md:py-12">
            <h2 className="text-4xl text-center tracking-wide mb-6">
              Add ToDo Items
            </h2>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col text-lg"
            >
              <label htmlFor="fName">Full Name</label>
              <input
                type="text"
                id="fName"
                {...register("fName", {
                  required: "Full Name is required.",
                })}
                className="outline-none px-4 py-2 mt-1 mb-1 border rounded-sm shadow-sm tracking-wide"
                placeholder="Enter Full Name"
              />
              {errors.fName && (
                <p className="text-sm text-red-600">{errors.fName.message}</p>
              )}
              <div className="mb-3" />
              <label htmlFor="title">Task Title</label>
              <input
                type="text"
                id="title"
                className="mt-1 mb-1 outline-none px-4 py-2 border rounded-sm shadow-sm trackig-wide"
                placeholder="Enter the title"
                {...register("title", {
                  required: "Title is required.",
                })}
              />
              {errors.title && (
                <p className="text-sm text-red-600">{errors.title.message}</p>
              )}
              <div className="mb-3" />
              <label htmlFor="taskDetails">Task Details</label>
              <textarea
                id="taskDetails"
                placeholder="Enter the task details..."
                rows={5}
                className="border outline-none px-4 py-4 rounded-sm shadow-sm tracking-wide my-1"
                {...register("taskDetails", {
                  required: "Field must not be empty.",
                })}
              ></textarea>
              {errors.taskDetails && (
                <p className="text-sm text-red-600">
                  {errors.taskDetails.message}
                </p>
              )}
              <div className="mt-3 mb-3 md:grid grid-cols-2 gap-12">
                <div className="flex flex-col mb-6 md:mb-0">
                  <label htmlFor="priority">Select Task Priority</label>
                  <select
                    id="priority"
                    className="mt-1 border px-4 py-2 tracking-wide rounded-sm shadow-sm"
                    {...register("priority", {
                      required: "Select a task priority",
                      validate: (value) =>
                        value !== "" || "Choose a Task Priortiy",
                    })}
                  >
                    <option>Select an option</option>
                    {PRIORITY.map((item, index) => (
                      <option key={index} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {errors.priority && (
                    <p className="text-sm text-red-600">
                      {errors.priority.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col">
                  <label htmlFor="taskDate">Pick a Date</label>
                  <Controller
                    name="taskDate"
                    id="taskDate"
                    control={control}
                    defaultValue={null}
                    rules={{ required: "Task Date is required." }}
                    render={({ field }) => (
                      <DatePicker
                        placeholderText="Select a date"
                        selected={field.value}
                        onChange={(date) => field.onChange(date)}
                        dateFormat="dd/MM/yyyy"
                        minDate={new Date()}
                        showYearDropdown
                        scrollableYearDropdown
                        className="px-4 border py-2 w-full outline-none rounded-sm shadow-md tracking-wider"
                      />
                    )}
                  />
                  {errors.taskDate && (
                    <p className="text-sm text-red-600">
                      {errors.taskDate.message}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-12 rounded-sm shadow-md cursor-pointer bg-blue-600 mt-6 text-white uppercase tracking-wider"
              >
                Add Task
              </button>
            </form>
          </div>
          <div className="bg-gray-200 shadow-md rounded-xl px-6 py-6 md:px-12 md:py-12">
            <h2 className="text-center text-3xl mb-3">Todo Item list</h2>
            {item.map((i) => (
              <div
                key={i.id}
                className="bg-gray-100 shadow-md rounded-sm mb-3 w-full px-4 py-4 flex items-center gap-6"
              >
                <input
                  type="checkbox"
                  className="outline-none border rounded-xs h-5 w-5"
                  onClick={() =>
                    dispatch({
                      type: ACTION_TYPES.TOGGLE_TASK,
                      payload: { id: i.id },
                    })
                  }
                />
                <div
                  className={`flex flex-col gap-3 ${i.isComplete ? "line-through" : ""}`}
                >
                  <h3 className="font-semibold text-xl tracking-wide">
                    {i.title}
                  </h3>
                  <p className="text-lg text-gray-500">Author - {i.fName}</p>
                </div>
                <div
                  className={`border flex items-center rounded-sm justify-center w-fit px-2 h-8 text-white ${(i.priority === "Low" && "bg-green-400") || (i.priority === "Medium" && "bg-yellow-400") || (i.priority === "High" && "bg-red-400")}`}
                >
                  <span>{i.priority}</span>
                </div>
                <DropDownBtn
                  id={i.id}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  handleViewTask={handleViewTask}
                  handleEditTask={handleEditTask}
                  dispatch={dispatch}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ViewDetails
        selectedItem={selectedItem}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
    </>
  );
}

export default TodoPage;

function DropDownBtn({
  id,
  setActiveDropdown,
  activeDropdown,
  handleViewTask,
  handleEditTask,
  dispatch,
}) {
  return (
    <div className="relative">
      <button
        onClick={() => setActiveDropdown((prev) => (prev === id ? null : id))}
        className="cursor-pointer"
      >
        <img
          src={DotImg}
          alt="Three Dots Icon"
          className="h-6 w-fit object-contain"
        />
      </button>
      {activeDropdown === id && (
        <ul className="absolute top-full mt-1 right-0 bg-gray-300 shadow-sm w-36 h-fit z-20">
          <li
            onClick={() => {
              handleEditTask(id);
              setActiveDropdown(false);
            }}
            className="flex items-center gap-2 px-3 py-3 cursor-pointer hover:bg-gray-200"
          >
            <img
              src={EditImg}
              alt="Edit Icon"
              className="h-5 w-5 object-contain"
            />
            Edit
          </li>
          <li
            onClick={() => {
              dispatch({ type: ACTION_TYPES.DELETE_TASK, payload: id });
              setActiveDropdown(null);
            }}
            className="flex items-center gap-2 px-3 py-3 cursor-pointer hover:bg-gray-200"
          >
            <img
              src={DeleteImg}
              alt="Delete Icon"
              className="h-5 w-5 object-contain"
            />
            Delete
          </li>
          <li
            onClick={() => {
              handleViewTask(id);
              setActiveDropdown(null);
            }}
            className="flex items-center gap-2 px-3 py-3 cursor-pointer hover:bg-gray-200"
          >
            <img
              src={ViewImg}
              alt="View Icon"
              className="h-5 w-5 object-contain"
            />
            View
          </li>
        </ul>
      )}
    </div>
  );
}

function ViewDetails({ selectedItem, isOpen, setIsOpen }) {
  if (!isOpen || !selectedItem) return null;
  return (
    <div
      className="fixed top-0 left-0 w-screen h-screen bg-black/60 z-100"
      onClick={() => setIsOpen(false)}
    >
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-8 rounded-lg max-w-lg">
        <h2 className="text-2xl font-semibold tracking-wide mb-2">
          {selectedItem.title}
        </h2>
        <div className="h-0.5 w-full rounded-full mb-3 bg-black" />
        <p className="text-end text-gray-500 text-lg mb-3">
          By - {selectedItem.fName}
        </p>
        <p className="tracking-wider leading-7 text-justify mb-1">
          {selectedItem.taskDetails}
        </p>
        <div className="h-0.5 w-full mb-3 rounded-full bg-black" />
        <p className="mb-3">
          Schedule for :{" "}
          <strong className="text-lg">
            {selectedItem.date
              ? selectedItem.date.toLocaleDateString("en-GB")
              : "N/A"}
          </strong>
        </p>
        <div className="flex justify-between items-center mb-3">
          <button
            className={`${(selectedItem.priority === "Low" && "bg-green-400") || (selectedItem.priority === "Medium" && "bg-yellow-400") || (selectedItem.priority === "High" && "bg-red-400")} px-4 h-10 rounded-xs text-white`}
          >
            {selectedItem.priority}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="bg-red-600 text-white h-10 w-24 uppercase tracking-wider cursor-pointer rounded-xs hover:bg-red-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
