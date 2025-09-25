import { useState,useEffect } from 'react'


import './App.css'


function App() {
  const url="https://motivational-spark-api.vercel.app/api/quotes/random";

  const [quote,setquotes]= useState();
  const [author,setauthor]= useState();
  const [cnt,setcnt]= useState(0);

 

  useEffect(()=>{
    fetch(url)
    .then(res=>res.json())
    .then(data=>{
      setquotes(data.quote);
      setauthor(data.author)
    })
  },[cnt])


 function update(){
    setcnt(cnt+1);
  }

  return (
      <div class='container'>
        <h1>QUOTES</h1>
        <h2>{quote}</h2>
        <h3>{author}</h3>
        <button onClick={(update)}>Get New Quote </button>
      </div>
  )
}

export default App
