import {Routes,Route} from 'react-router-dom'
import VisitorPage from './Components/VisitorPage'
import eventContext from './Context/eventContext'
import { useState } from 'react';
import Container from './Components/Container';
import EventInfo from './Components/EventInfo';


function App() {

  const [eventName, setEventName] = useState("Freshers-Party");
  const [organiserName, setOrganiserName] = useState("Sanika");

  const eventInfo = {
    eventName,
    organiserName,
    setEventName,
    setOrganiserName
  };


  return (
    <div >
    <h1 style={{textAlign:"center"}}> Visitor Book + Event Info Manager </h1>
    <eventContext.Provider value={eventInfo}>
      <Container>
      {/* <VisitorPage></VisitorPage> */}
      <Routes>
          <Route path="/" element={<VisitorPage />} />
          <Route path="/event" element={<EventInfo />} />
        </Routes>
         </Container>
    </eventContext.Provider>
    </div>
  )
}

export default App
