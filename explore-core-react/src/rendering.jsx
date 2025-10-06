
// ==-== There are six conditional rendering in React Js ==-== //

// method : 01
    export  default function toDo({task, isDone}) {
            if (isDone === true) {
                return <li>Done: {task}</li>
            } else {
                return <li>Do Now : {task}</li> } }
        
// method : 02
    function toDo({task, isDone}) {
            if (isDone === true) {
                return <li>Done: {task}</li>
            }
            return <li>Do Now : {task}</li> }

// method : 03 ternary operator
    function toDo({task, isDone}) {

    // return isDone ? true : false
        return isDone ?
        <li>Do Now {task}</li> :
        <li>Not Done {task}</li> }

// method : 04 And => && operator
    function toDo({task, isDone}) {

        // when condition become true only then i can show
        // return isDone && <p> display result </p>
        return isDone && <li>Do Now {task}</li> }
    

// method : 05 OR => || operator 
    function toDo({task, isDone}) {
        // when condition become false only then i can show
        // return isDone && <p> display result </p>
        return isDone || <li>Do Now {task}</li> }
    

// method : 06  Using Variable 
    function toDo({task, isDone}) {
        let listItem;
        if (isDone === true) {
            listItem = <li>Done: {task}</li>
        
        } else {
             listItem = <li>Do Now : {task}</li>
        }
        return listItem; }
          
  // More Advanced rendering lists of users using map 

  function App() {
     const actors = ['bapparaj', 'shakib-khan', 'salman khan'];

     return (
        <>
        
        <h3>React core concept part 01</h3>

        {/* this is the super power of jsx we can use directly javascript inside the functiion just by using carli basis */}

        {
            actors.map((actor) => {
                // we can call any components here
                <Actors actor={actor}></Actors>
            })

        }
        
        
        
        
        </>
     )
  }

    
