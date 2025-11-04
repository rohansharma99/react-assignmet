import React from "react";

const Card=({name,course,feedback})=>{
  return(
    <div>
      <p>Nme:{name}</p>
      <p>Course:{course}</p>
      <p>Feedback:{feedback}</p>
    </div>
  )
}
export default Card