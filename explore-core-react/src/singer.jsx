
import './App.css'
import React from 'react';


const Singer = ({singer}) => {
    return (
        <div className = 'displayStyle' >
            <h3> Name : {singer.name}</h3>
            <p> Age : {singer.age}</p>
        </div>
    );
};

export default Singer;


  function App() {
    
     const actors = ['Bapparaj', 'Salman Khan', 'Shakib Khan'];

     const singers = [
       {id: 1, name: 'Tahsan', age: 45},
       {id: 2, name: 'Imran', age: 55},
       {id: 3, name: 'Habib wahid', age: 34}
     ]

     return (
        <>

        {
            actors.map((actor) => { 
                // we can call any components here
                return <Actor actor={actor}></Actor>
             })
        }

        {
          singers.map(singer => <Singer id = {singer.id} singer={singer} > </Singer>
          
          )
        }

        </>
     )
  }