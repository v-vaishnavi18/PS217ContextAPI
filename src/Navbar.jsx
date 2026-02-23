import { NavLink,Link } from "react-router-dom";


function Navbar(){
    return(
        <>
        <Link to="/">Student</Link>
        <NavLink to="/Home">Home</NavLink>
        <NavLink to="/About">About</NavLink>
        <NavLink to="/Contact">Contact</NavLink>
        <NavLink to="/Student">Student</NavLink>
        <NavLink to="/User/vaishnavi/valande">User/</NavLink>

        {/*<NavLink to="/User">User</NavLink>*/}


       


        <a href="/">Hellooo</a>

        </>
    )
}
export default Navbar;