import * as React from "react";
import { BrowserRouter,Route,Routes  } from "react-router-dom";
import { Home } from "./componate/Pages/Home";
import { About } from "./componate/Pages/About";
export default function App() {
      return (      
       <BrowserRouter>      
     <Routes> 
          <Route exact path="/" element={<Home/>} />
          <Route path="/about" element={<About/>} />
          </Routes>  
        </BrowserRouter>
        
      );
    }
    




