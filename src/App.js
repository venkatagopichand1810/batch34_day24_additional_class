import Child from "./component/Child"
import Logout from "./component/Logout"

function App() {

  function handleMessagefromChild(message) {
    alert(message)

  }

  // function handleLogout() {
  //   alert("user logged out")
  // }

  return (
    <>

      <Child sendData = {handleMessagefromChild}/>

      {/* <Logout onLogout = {handleLogout} /> */}
    
    </>
  )

}

export default App


// when i wanted to send the data from child to parent, we have to send function  as a prop