
import './App.css'
import { Suspense } from 'react'
import User from './user'
import Plants from './Plants'

// method 01
 const fetchUsers = fetch ('https://openapi.programming-hero.com/api/plants')
        .then(res => res.json());

// method 02
const fetchUsers2 = async () => {
    const res = await fetch('https://openapi.programming-hero.com/api/plants');
    return res.json()
}

function App() {

  // calling the promise that i get from method 02;
    const fetchUser2 = fetchUsers2();
    
  return (
    <>
    {/* method 01  */}
    <Suspense fallback={<h3> loading.....</h3>}>
        <User fetchUsers = {fetchUsers}></User>
    </Suspense>

    {/* method 02 */}
     <Suspense fallback={<h3> loading.....</h3>}>
        <Plants fetchUse = {fetchUser2}></Plants>
    </Suspense>
    
    </>
  )
}

export default App


