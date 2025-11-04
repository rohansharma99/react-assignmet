import { useState } from 'react'
import Card from './components/Card'
import FeedbackForm from './components/FeedbackForm'
import Header from './components/Header'
import { Feedback } from './components/Feedback'
function App() {
  

  return (
    <>
    <Header></Header>
      <Card></Card>
      <Feedback/>
      
    </>
  )
}

export default App
