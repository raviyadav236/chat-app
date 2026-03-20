  import ChatWindow from "./component/ChatWindow"
  import Sidebar from "./component/Sidebar"
  import Registrationform from "./component/registertion-form/Registrationform";
  import TypeIndicator from "./component/Typingindicator";
  import { useState } from "react";

  function App() {
    const [onSelectUser , setonselectUser] = useState(null);
    const user = {
      name: "Ravi Yadav",
      avatar: "https://i.pravatar.cc/100",
      status: "online"          
    }

    return (
      <div className="flex h-screen">
        <Registrationform/>
        {/* <Sidebar user = {setonselectUser} /> */}
        {/* <ChatWindow user={user} /> */}
        {/* <TypeIndicator/> */}
        
        
      </div>
    )
  }

  export default App