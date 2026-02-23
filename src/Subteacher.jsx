import { createContext } from "react";
import Student from "./Student";

var Sc = createContext();
var Sname = createContext();

function Subteacher(){

    return(
        <>
        <Sc.Provider value = {"69"}>
            <Sname.Provider value = {"Hardik"}>
                <Student/>
            </Sname.Provider>
        </Sc.Provider>

        </>
    )
}
export default Subteacher;
export {Sc, Sname};