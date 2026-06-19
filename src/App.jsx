import React from 'react'
// import User from './components/Add';
import Button from './components/Button';
// import Sub from './components/Sub';
function App() {
  const items = ["Apple", "Banana", "Cherry", "Orange", "Grapes"];  
  return(
    
  <>
   <ul>
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
   </ul>


  </>
    
  )
}
// function App() {
//   return(
//   <>
//   <Add/>
//     <Sub/>
//   </>
    
//   )
// }




export default App
