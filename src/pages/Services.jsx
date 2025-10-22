import React, { useState } from 'react';
/*


function Button({label, ...rest}){
return (
    <div className='mt-10'>
    <h1 className='text-3xl font-sans text-cyan-700 font-medium underline'>This page is regarding Services page.</h1>
    <button {...rest} className='mt-15 px-2 py-1 rounded bg-blue-400 text-white font-mono text-xl'>
    {label}
    </button>
    </div>
  );
}

const Services = () => {
  return (
    <div>
      <Button label="Click Me"className="btn" onClick={() => alert("Clicked!")} />
    </div>
  );
};
export default Services;
*/


// import React from 'react';
// import Services from './Services';

//todo: Second Practices.


/*
function Input({type='text',...props}){
  return <input type={type}{...props} className='border rounded p-0.5 pl-1.5 mt-2'/>
}
function Services (){
  return (
    <div className='mt-12'>
      <Input placeholder="Enter your name." /><br />
      <Input placeholder="Enter your password."type='password'/>
      </div>
    );
  };

  export default Services;
  */
 /*

 function Services(){
  const shoot = (a)=>{
    alert(a);
  }

  return(
    <div className='mt-22'>
    <p id='ss'>Hover me!</p>
      <button onClick={()=>{shoot('Button has been clicked.')}} className='bg-blue-400 px-2 py-1 rounded text-lg text-white'>Click me</button>
      </div>
  )
}



export default Services;
*/
/*



todo: No1 Function.



function MissedGoal() {
  return <h1 className='mt-10'>Missed!</h1>;
}



todo: No2 Function.
function MadeGoal() {
  return <h1 className='mt-10'>Goal!</h1>;
}



todo: No3 for conditional function that which is rendered. 



function Services(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}


export default Services;
*/

function Services(){
  const lists = ['Apple', 'Banana', 'Green Apple', 'Wood Apple', '1st Year Result','Orange'];
  const shoot = (a)=>{
    alert(a);
  }

  const [count, setCount]= useState(0);

  return(
    <>
    <button className='mt-20 px-2 py-1 bg-amber-300 rounded font-bold' onClick={()=>setCount(count + 1)}>Click me</button>
    <div className='mt-2 font-black'>{count}</div>
      <ul className='mt-12 md:mt-14'>
        {lists.map((car, index) => <li key={index}>I am a { car }</li>)}
      </ul>
      <button onClick={()=>shoot('You are a Goat!')} className='border px-2 py-1 rounded bg-blue-800 text-white font-bold'>Take the shot !</button>
    </>
  )
}
export default Services;