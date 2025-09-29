
import Chai from "./chai"

function App() {
  const username = "Chai aur code"
  return (
   <div>
    <h1>React by react vite</h1>
      <h3>Rules</h3>
      STEP-1:- open your terminal
      <br></br>
      STEP-2:- Run this command
      <br></br>
      (i) npm create vite@latest 01vitereact
      <br></br>
      Note:- 01vitereact is the folder name for your project.
      <br></br>
      STEP-3:- Go into the folder and install dependencies
      <br></br>
      (i) cd 01vitereact
      <br></br>
      (ii) npm install
      <br></br>
      STEP-4:- npm run dev 
      <br></br>
      NOTE: npx create vite@latest = It is use for website
      <br></br>
      <br></br>
      <Chai/>
      <br></br>
      <h1>React me variable ko indicate karne ke liye curly braces me likhte hai. example - {username}</h1>
   </div>
  )
}

export default App
