import Home from "./Home";
import Student from "./Student";
import Subteacher from "./Subteacher";
import Contact from "./Contact";
import {Routes,Route} from 'react-router-dom';
import About from "./About";
import Error from "./Error";
import User from "./User";
import Navbar from "./Navbar";

function App(){

  return(

    <>
    <Navbar/>
      {/*<Subteacher/>*/}
      {/*<Student/>*/}

      <Routes>             
      <Route path = "/Home" element = {<Home/>}></Route>     
      <Route path = "/About" Component ={About} ></Route>    
      <Route path = "/Contact" Component = {()=> <Contact/>}></Route> 
      <Route path = "/" Component = {Subteacher}/> 
      <Route path = "*" Component={Error}></Route>
      <Route path="/Student" Component={Student}></Route>
      <Route path="/User/:fname/:lname" element={<User/>}></Route>

      {/*<Route path="/User" Component={User}></Route>*/}

      {/*<Route path="/User/:fname" element={<User/>}></Route>*/}
      
      </Routes>

    </>
  )
}
export default App;