import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Footer from './component/Footer';
import Header from './component/Header';
import Card from './component/Card';
import arr from './util/dummy'
import { useState } from 'react';
//header
//body
//Footer
 //first know how to generate cards
 // this function return a card
 
 
 //const arr=[{cloth:"top",offer:"30-50%off"},{cloth:"pajama",offer:"30-40%off"},{cloth:"tshirt",offer:"20-50%off"},{cloth:"skirt",offer:"30-60%off"},{cloth:"lahenga",offer:"50-70%off"},{cloth:"shirt",offer:"80-90%off"},{cloth:"lower",offer:"10-20%off"},{cloth:"bag",offer:"10-20%off"}]
 // assigning display flex property to enables its children flex one after another


function App()
{  
    //header 
    //body
    //Footer
    let [A,setarr]=useState(arr);
    function sortArray(){
      A.sort((a,b)=>a.price-b.price);
      setarr([...A]);
    }
    function priceAbove500()
    {
     const b= arr.filter((value)=>value.price>499)
     setarr(b)
    }
  return( 
    <> 
    <Header/>
    <button className="sort" onClick={sortArray}> SortByPrice</button>
    <button onClick={priceAbove500}>Price above 499</button>
    <div className="middle" style={{display:"flex",gap:"5px",flexWrap:"wrap",margin:"10px"}}>
      {/* <Card cloth="tshirt"offer="60-80"/>
       <Card cloth="top"offer="30-50"/>
       <Card cloth="tshirt"offer="60-80"/>
       <Card cloth="tshirt"offer="40-80"/>
       <Card cloth="pajama"offer="60-80"/>
       <Card cloth="tshirt"offer="60-70"/>
       <Card cloth="shirt"offer="20-30"/>
       <Card cloth="tshirt"offer="60-70"/>
       <Card cloth="tshirt"offer="10-50"/> */}
       
       {
          A.map((value,index)=> <Card key={index} cloth={value.cloth} offer={value.offer} price={value.price}/>)
       }
       {/* return an array of cards */}
       </div> 
       <Footer/>
    
    </>)
    
}
const root=ReactDOM.createRoot(document.getElementById('root'))
root.render(<App/>)
