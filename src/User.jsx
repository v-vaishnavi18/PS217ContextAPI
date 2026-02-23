import { useLocation, useParams } from "react-router-dom";

function User(){

    var {fname,lname}=useParams();
    var location = useLocation();
    
    return(
        <>
        <h1>This is from user page</h1>
        <h2>User name is {fname} {lname}</h2>
        <h5>Current URL : {location.pathname}</h5>

        </>
    )
}
export default User;