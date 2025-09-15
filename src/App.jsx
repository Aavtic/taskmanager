import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CreateTask from './pages/CreateTask'
import ViewTasks from './pages/ViewTasks'

function App() {
    return (
    <>
    <BrowserRouter>
        <Routes>
            <Route path="/create_task" element={<CreateTask />} />
            <Route path="/view_tasks" element={<ViewTasks />} />
            <Route path="*" element={<ViewTasks />} />
        </Routes>
    </BrowserRouter>
    </>
    )
}

export default App;
