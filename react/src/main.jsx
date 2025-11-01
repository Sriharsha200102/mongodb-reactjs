import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { createBrowserRouter,Router,RouterProvider } from 'react-router-dom'
import {Todolist} from './Todos.jsx' 
import {Updatetodo} from './Updatetodo.jsx'


const router = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
        path:"updateTodo/:id",
        element:<Updatetodo></Updatetodo>,
            },
            {
              path:'/',
              element:<Todolist></Todolist>
            }
          ]
    }
  ])

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <RouterProvider router={router}></RouterProvider>
    </Provider>
)
