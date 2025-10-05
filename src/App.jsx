
import './App.css'
import GeneralInfo from './components/GeneralInfo'
import Education from './components/Education'
import WorkExp from './components/WorkExp'
import { useState } from 'react'

function App() {
  const [locked, setLocked] = useState(false)
  function clickLock() {
    if (locked) {
      setLocked(false)
    } else {
      setLocked(true)
    }
  }

  return (
    <>
      <GeneralInfo />
      <Education locked={locked}/>
      <WorkExp locked={locked}/>
      <button onClick={clickLock}>{locked ? "Unlock" : "Lock"}</button>
    </>
  )
}

export default App
