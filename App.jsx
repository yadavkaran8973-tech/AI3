import {useState} from 'react';

export default function App(){
 const [prompt,setPrompt]=useState('');

 return (
   <div>
     <h1>AI Photo Tool</h1>

     <input
      placeholder='Enter prompt'
      value={prompt}
      onChange={(e)=>setPrompt(e.target.value)}
     />

     <input type='file'/>

     <button>Generate</button>
   </div>
 )
}
