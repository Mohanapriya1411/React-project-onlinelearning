import React, { useState } from 'react';

function Usestate() {
  const [color, setColor] = useState("red");
  return (
    <div>
      <h1>My Favorite Color {color}!</h1>
       <button type='button' onClick={()=>setColor("Blue")}>Blue</button>
    </div>
  );
}

export default Usestate;
