import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import reportWebVitals from './reportWebVitals';
import Mynew from './Mynew';
// import  Now  from './Now';
import Mytask from './Mytask';

// import Garage from './Garage';
import Car from './Car';
import Carinfo from './Carinfo';
import Test from './Test';
import Usestate from './Usestate';
import Newweb from './Newweb';
import OnlineLearning from './OnlineLearning';
const root = ReactDOM.createRoot(document.getElementById('root'));
{/* <Garage/> */ }
// let x=" Anbu";
let y = [1990, 1992];
let a = { name: "Ford", color: "Red" }


function Garage() {
  return (
    <>
      <h1>Who lives in my garage?</h1>
      <Test brand="Toyota" /></>
  )


}


root.render(
  <React.StrictMode>
    {/* <Mynew />
    <App />
  <task />
  
    <Mytask/> */}

    {/* <Greet name={x}/>
    <Car model=" Toyota"  year={2025} color=" Red"/> */}
    {/* <Carinfo year={y} carde={a} /> */}

{/*     
    <Garage /> {/*  */}
    {/* <Usestate/>  */}
    {/* <Newweb/> */}
    <OnlineLearning/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
