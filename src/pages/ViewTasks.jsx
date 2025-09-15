import { useState, useEffect, useRef } from 'react'

import "./ViewTasks.css"


function ViewTask(props) {
    const [edit, setEdit] = useState(false);
    const [title, setTitle] = useState(props.item.title);
    const [desc, setDesc] = useState(props.item.description);

    const [newTitle, setNewTitle] = useState(props.item.title);
    const [newDesc,setNewDesc] = useState(props.item.description);
    let pageStart = useRef(false);

    const updateData = (title, desc) => {
        let storedItems = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedItems.map(item => {
            if (item.id === props.item.id) {
                item.title = title;
                item.description = desc;
            }
        });
        console.log('setTask')
        props.setTasks(storedItems)
        updateTasks(JSON.stringify(storedItems))
    }

    useEffect(() => {
        if (pageStart.current === false) {
            pageStart.current = true;
            return;
        }
        console.log('here')
        if (!title || !desc) return;
        updateData(title, desc);
    }, [title, desc])

    return(
        <>
        <div className="left">
            {/* <div className="title-div"><p className="item-title">{props.item.title}</p></div> */}
            <div className="task-text">
            <div className={`title-div`}><input className={`item-title ${edit ? "item-title-edit" : ""}`} onChange={(e)=>setNewTitle(e.target.value)} value={newTitle} disabled={!edit}></input></div>
            <div className="desc-div"><input className={`item-desc ${edit ? "item-desc-edit" : ""}`} onChange={(e)=>setNewDesc(e.target.value)} value={newDesc} disabled={!edit}></input></div>
            </div>
        </div>

        <div className="right">
            <button className="delete-btn">Delete</button>
            <button onClick={() => {setEdit(!edit)}}className="edit-btn">Edit</button>
            <button className="apply-btn" onClick={() => {setTitle(newTitle); setDesc(newDesc); setEdit(false)}}>Apply</button>
            <button className="cancel-btn" onClick={() => {setNewTitle(title); setNewDesc(desc); setEdit(false)}}>Cancel</button>
        </div>
        </>
    )

}

function updateTasks(tasks) {
    localStorage.setItem("tasks", tasks)
}

function ViewTasks() {
    const [tasks, setTasks] = useState([]);
    const getTasks = () => {
        let storedData = JSON.parse(localStorage.getItem('tasks') || '[]');
        setTasks([...storedData]);
    }

    useEffect(() => {
        getTasks();
    }, []);

    console.log(tasks)

    return (
        <div id="main">
        <div id="tasks-div">
            {
                tasks ? (
                    tasks.map(item => (
                        <div key={item.id} className="task-div">
                            <ViewTask item={item} setTasks={setTasks}/>
                        </div>
                    ))
                ) : (
                    <p>No task found</p>
                )
            }
        </div>
        </div>
    )
}

export default ViewTasks;
