import eventContext from "../Context/eventContext";
import {  Link} from 'react-router-dom'
import { useContext, useState } from "react";
import { FaRegStar } from "react-icons/fa";

function EventInfo(){
    const {eventName,organiserName, setEventName,setOrganiserName} = useContext(eventContext);
    const [events,setevents]=useState([]);

    function handleEventOnChange(event){
        setEventName(event.target.value);

    }

    function handleOrganiserOnChange(event){
        setOrganiserName(event.target.value);

    }

    function handleSave(){
        let newevents={eventName , organiserName}
        setevents([...events,newevents])
    }

    function handleDelete(index){
        let deleted=events.filter((_,i)=>i!=index);
        setevents(deleted);
    }

    return(
        <>
        <h2><FaRegStar /> Event Name</h2>
        <input type="text" value={eventName} onChange={handleEventOnChange} style={{height:"25px"}}></input>

        <h2>Organizer Name</h2>
        <input type="text" value={organiserName} onChange={handleOrganiserOnChange} style={{height:"25px"}}></input><br></br><br></br>

        <button onClick={handleSave} style={{height:"25px"}}>Save Event Info</button><br></br><br></br>

        {/* <ul> */}
       
            {events.map((events,index)=>(
                
                <li style={{listStyle:"none"}}>
                     <h3 style={{color:"purple"}}>Event Info :</h3>
                    <li><h3>Event Name : {events.eventName} </h3></li>
                    <li><h3>Organize by :  {events.organiserName}</h3></li>
                    <button onClick={()=>handleDelete(index)} style={{height:"25px"}}>Delete</button><br></br><br></br>
            </li>))}<br></br>
        {/* </ul> */}

        <Link to="/" >Back To Check In</Link>

        </>
    )
}
export default EventInfo;