import React, { useState } from 'react';

import "./ToDo.css";

const ToDo = () => {
    // stores what the user is currently typing
    const [data, setData] = useState("");  
   //  stores the list of all todo item 
    const [input, setInput] = useState([]);

    const handleSubmit = (e) => {
        // Prevent page reload when the form is submitted
        e.preventDefault(e);

        // If user clicks submit without typing anything than show alert
        if(data === ""){
            alert("please enter a todo item");
            return;
        }

        // if the item already exists in the list 
        if(input.includes(data)){
            alert("This item already exist");
            return;
        }
    
        setInput([...input, data]);
        setData("");
    }

    const handleDelete = (index) => {
        const filterItem = input.filter((item, i) => {
            return i !== index;
            
        })
        setInput(filterItem);

    }
    return (
  <div className="todo-container">
    <form onSubmit={handleSubmit}>
      <h1>To Do List Project</h1>

      <input type="text"value={data} placeholder="Enter your task" className="todo-input"onChange={(e) => setData(e.target.value)}/><br />

      <button type="submit" className="submit-btn">Submit</button>

    </form>

    {input.map((item, index) => ( <div key={index} className="todo-item"> <span>{item}</span><button className="delete-btn"onClick={() => handleDelete(index)}> Delete</button> </div> ))} </div>
    
);
}

export default ToDo;
