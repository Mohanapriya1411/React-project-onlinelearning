import React from 'react'

function Car (props)  {
  return (
   <h1> Car Model{props.model} {props.color}  {props.year}</h1>
  )
}

export default Car;