// import HeroSection from "./components/HeroSection"
import Navbar from "./components/Navbar"
// import Player from "./components/Player"
// import Queue from "./components/Queue"
// import Sidebar from "./components/Sidebar";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import HomePage from "./pages/HomePage";
import Playlist from "./pages/Playlist";


function App() {

  return (
    <>
 


{/*           
      <hr className="text-gray-200"/>

      <div className="w-full py-12 flex bg-[#f6f6f6] h-screen">
        <div className="w-1/6">
             <Sidebar />
        </div>
       
        <div className="w-10/11 overflow-y-auto hide-scrollbar">
           <HeroSection />
        </div>

        <div className="w-1/16 py-12">
        <div className="mt-20">
            <Queue />
        </div>
         
        </div>
        
      </div>
      <div className="fixed bottom-0 left-0 w-full z-50 h-[80px] bg-[#f6f6f6] border-t border-gray-200">
        <Player />
      </div> */}

      <Router>
            <div className="fixed top-0 left-0 z-50 bg-[#f6f6f6] w-full">
      <Navbar />

    </div>
         <Routes>
            <Route path = "/" element = {<HomePage />}/>
            <Route path = "/play-list" element = {<Playlist />}/>
         </Routes>
      </Router>
    </>
  )
}

export default App
