import { useState } from "react"
const FeedbackForm=()=>{
  const[name,setName]=useState("")
  const[course,setCourse]=useState("")
  const[feedback,setFeedback]=useState("")

  const handeler=(e)=>{
    e.preventDefault()
    console.log("Name:",name)
     console.log("Course:",course)
      console.log("Feedback:",feedback)
      return(
         <div>
            <form>
             
           <input type="text" >mansvi</input>
            <input type="text" onChange={handeler} placeholder="Enter your Name"/>
            <input type="text" placeholder="Enter your name"  onChange={handeler}></input>
            <input type="text" placeholder="Enter your course" onChange={handeler}></input>
            <textarea placeholder="Enter your Feedback" onChange={handeler}></textarea> 
            <textarea placeholder="Enter your Feedback" onChange={(e) => setFeedback(e.target.value)}></textarea> 
            <button type="Submit">Submit</button>

         </form>

        </div>
        
       
      )
  }
}
export default FeedbackForm