import { useContext, useEffect, useRef, useState } from "react";
import { CiUser } from "react-icons/ci";
import { BiAddToQueue } from "react-icons/bi";
import { AiTwotoneProfile } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import eventContext from "../Context/eventContext";
import {  Link} from 'react-router-dom'

function VisitorPage() {

    const [list, setlist] = useState([]);
    const [name, setName] = useState("");
    const [visitorName, setvisitorName] = useState("");
    const inputRef = useRef("");

    useEffect(() => {
    inputRef.current.focus();
        }, []);

        function handleClick() {
        setlist([...list, name]);
        setvisitorName(name);
        console.log(visitorName);
        setName("");

    }
    function handleOnChange(event) {
        setName(event.target.value);
    }

    const {eventName,organiserName} = useContext(eventContext);

    return (
        <>
            <h3><CiUser /> Enter Your Name: </h3>
            <input type="text" placeholder="Enter name" ref={inputRef} value={name} style={{height:"25px"}} onChange={handleOnChange}></input>&nbsp;&nbsp;&nbsp;
            <button onClick={handleClick} style={{height:"25px",backgroundColor:"rgb(211, 153, 77)"}}>Check In</button>
            <h2 style={{color:"purple",textAlign:"center"}}>Welcome {visitorName} !</h2>

            <div>
                <h4><AiTwotoneProfile />Visitors List :</h4>
                <ul>
                    
                    {list.map((element) => (<li style={{listStyle:"none"}}><b>{element}</b></li>))}
                </ul>
            </div>

            <div>
                <h3><BiAddToQueue /> Event: {eventName}</h3>
                <h3><CgProfile />Organizer: {organiserName}</h3>
                  <Link to="/event" >
                        Go to Event Info
                    </Link>
            </div>
        </>
    )
}
export default VisitorPage;