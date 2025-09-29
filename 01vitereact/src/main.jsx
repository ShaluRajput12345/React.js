import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'

function myAPP(){
    return(
        <div>
            <h1>Custom APP </h1>
        </div>
    )
}

// const reactElement = {
//     type : 'a',
//     props : {
//         href : "https://google.con",
//         target : "_blank"
//     },
//     children : "Click me to visit google"
// }
// reactElement gives error because it is object

const anotherElement = (
    <a href='https://google.con' target='_blank'>Visit Google</a>
)
// anotherElement does not gives error 

const anotherUser = "Chai aur react";

const reactElement = React.createElement(
    'a',
    {href : 'https://google.con', target : '_blank'},
    'Click me to visit google',
    anotherUser
)

ReactDOM.createRoot(document.getElementById('root')).render(
  
    // <App />
    // myAPP()
    // or 
    // <myAPP/>
    // anotherElement  //here it is convert into object
    reactElement
  
)
