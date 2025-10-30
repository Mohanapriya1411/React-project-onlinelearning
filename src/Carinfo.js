import React from 'react'

function Carinfo (props)  {
  return (
    
    <>
    <h1> My Favorite car is a{props.carde.name},{props.carde.color}</h1>
    <p> But it has to from {props.year[0]},{props.year[1]}</p>
    </>
  );
}

export default Carinfo