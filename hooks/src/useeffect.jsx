import {useState,useEffect} from "react";

function MountedComponent(){
    const [count,setcount]=useState(0);
     useEffect(()=>{
       document.getElementsByTagName("title").innerHTML=`hello react`;
       console.log("title");
    },[]);
    return(
       <div>title changed</div>
    
);
}
export default MountedComponent;