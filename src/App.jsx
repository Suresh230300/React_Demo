import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./Components/Home"
import CreateEmployee from "./Components/CreateEmployee"
import ViewEmployee from "./Components/ViewEmployee"
import UpdateEmployee from "./Components/UpdateEmployee"
import PageNotFound from "./Components/PageNotFound"
import "./Style.css"

let routes=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
     path:"/create-employee",
    element:<CreateEmployee/>
  },
  {
     path:"/view-employee/:id",
    element:<ViewEmployee/>
  },
  {
     path:"/update-employee/:id",
    element:<UpdateEmployee/>
  },
  {
     path:"/*",
    element:<PageNotFound/>
  }
])
const App = () => {
  return (
    <RouterProvider router={routes}/>
  )
}

export default App

// For db.json topic

//!  To genearte API temperary search for chrome
//!  json server and install in command prompt
//* to install npm i json-server

// #Command
//@ when we close all the files then we should start to type  from these commands

// *s  npm i -g json-server      - it is used to instal json packages



// *json-server --watch db.json   

// #used to start a fake REST API server using the file db.json as its database.

// *Here’s what it does step by step:

//* json-server → Runs the JSON Server package.

// *--watch → Tells JSON Server to keep watching the db.json file. If you make changes to the file while the server is running, the API will automatically update without restarting.

//* db.json → The JSON file that acts as your database (contains collections like users, posts, products, etc.).


//@ npm run dev                      to run the application
