
// ==-==  Different way of handle event M-37.2 ==-==  //

function App() {

  // Method 01
   function handleClick () {
      alert('clicked outside normal function btn') }

   // Method 02
    const handleClick3 = () => {
        alert('clicked outside arrow function btn') }
    
   // Method 03
    const handleClick5 = (num) => {
        const newNum = num + 5;
          alert(newNum); }
    
  return (
    <>
     
      {/* =-= calling function from outside =-=  */}            
      <button onClick={handleClick}>Click Me 1</button>

       {/* =-= calling function from outside =-=  */} 
       <button onClick={handleClick3}>Click Me 2</button>

      {/* =-= Normal function inside button =-= */}
      <button onClick={function handleClick2() {
        alert('clicked inside normal function btn')
      }}>Click Me 3</button>

       {/* =-= Arrow function inside button =-=  */}
       <button onClick={() => {
          alert('clicked inside arrow function btn')
       }}>Clicked Me 4</button>

       {/* =-= parameter function btn =-=  */}
       <button onClick={() => {handleClick5(7)}}> Clicked 5</button>
              
    </>
  )
}

export default App

