import {Route, Routes } from "react-router-dom";
import LandingPage from "./landing/LandingPage";
import DeveloperPage from "./developer/DeveloperPage";
import PrivacyPage from "./privacypolicy/PrivacyPage";

const WebController=()=>{


    return(
        <>

    
        <Routes>

            <Route path = "/" element={<LandingPage/>}></Route>
            <Route path="/developer" element={<DeveloperPage/>}></Route>
              <Route path="/privacy" element={<PrivacyPage/>}></Route>
            
        </Routes>
     

        </>
    )

}


export default WebController;