import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import HomePage from './pages/HomePage'
import Header from './components/Header'
import tasks from './data.js'
import CreateTaskForm from './components/CreateTaskForm.jsx';
import EditForm from './components/EditForm.jsx';

const App = () => {
  
  return (
    <div>
      <BrowserRouter>
        <Header/>
          <Routes>
            <Route path='/' element={<HomePage data={tasks}/>}/>
            <Route path='/create' element={<CreateTaskForm/>}/>
            <Route path='/edit/:ID' element={<EditForm/>}/>
          </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App