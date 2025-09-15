import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import "./CreateTask.css"

export function InputBoxes(props) {
    return (
        <div className="create-task-cls">
        <div id="input-div">
            <label className="entry-name">Title</label><br/><input id="create-task-title" className="create-task-input-cls" onChange={(e) => props.setTitle(e.target.value)}/><br/>
        </div>
        <div id="desc-div">
            <label className="entry-name">Description</label><br/><input id="create-task-desc" className="create-task-input-cls"onChange={(e) => {props.setDesc(e.target.value)}}/><br/>
        </div>
        <button id="create-task-btn" onClick={props.handleCreate}>Create</button>
        </div>
    )
}


function CreateTask() {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const navigate = useNavigate();

    const save = (title, desc) => {
        let currentTime = Date.now()
        let storedItems = JSON.parse(localStorage.getItem('tasks') || '[]');
        console.log('itesms: ', storedItems)
        let jsonData = {
            id: currentTime,
            title: title,
            description: desc,
        }
        console.log(storedItems)
        storedItems.push(jsonData)
        localStorage.setItem('tasks', JSON.stringify(storedItems))
    } 

    const handleCreate = () => {
        if (!title) return;
        if (!desc) return;

        save(title, desc);
        navigate("/view_tasks");
    }

    return (
    <div id="main">
        <div id="create-task-div">
            <p id="heading">Create Task</p>
            <InputBoxes setTitle={setTitle} setDesc={setDesc} title={title} handleCreate={handleCreate}/>
        </div>
    </div>
    )
}

export default CreateTask;
