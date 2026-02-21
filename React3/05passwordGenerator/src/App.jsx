// import { useEffect, useState  } from "react";
// import "./App.css";

// const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
// const NUMBERS = "0123456789";
// const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// function App() {
//   const [length, setLength] = useState(16);
//   const [useNumbers, setUseNumbers] = useState(true);
//   const [useSymbols, setUseSymbols] = useState(false);
//   const [password, setPassword] = useState("");

//   const generatePassword = () => {
//     let chars = LOWERCASE;
//     if (useNumbers) chars += NUMBERS;
//     if (useSymbols) chars += SYMBOLS;

//     let result = "";
//     for (let i = 0; i < length; i++) {
//       const index = Math.floor(Math.random() * chars.length);
//       result += chars[index];
//     }
//     setPassword(result);
//   };

//   useEffect(() => {
//     generatePassword();
//   }, [length, useNumbers, useSymbols]);

//   const copyToClipboard = async () => {
//     await navigator.clipboard.writeText(password);
//     alert("Copied to clipboard!");
//   };

//   return (
//     <div className="container">
//       <div className="card">
//         <div className="input-row">
//           <input type="text" value={password} readOnly />
//           <button onClick={copyToClipboard}>Copy</button>
//         </div>

//         <div className="controls">
//           <input
//             type="range"
//             min="4"
//             max="32"
//             value={length}
//             onChange={(e) => setLength(Number(e.target.value))}
//           />
//           <span>Length ({length})</span>

//           <label>
//             <input
//               type="checkbox"
//               checked={useNumbers}
//               onChange={() => setUseNumbers(!useNumbers)}
//             />
//             Numbers
//           </label>

//           <label>
//             <input
//               type="checkbox"
//               checked={useSymbols}
//               onChange={() => setUseSymbols(!useSymbols)}
//             />
//             Characters
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
import { useState, useCallback, useEffect ,useRef } from 'react'

import './App.css'

function App() {
  const [length, setlength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")
  //useRef hook
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
  let pass = ""
  let str =
    "ABCDEFGHIJKLMNOPQRUVSTWXYZabcdefghijklmnopqruvstwxyz"

  if (numberAllowed) str += "0123456789"
  if (charAllowed) str += "!@#$%^&*_+-={}[]"

  for (let i = 0; i < length; i++) {
    const char = Math.floor(Math.random() * str.length)
    pass += str.charAt(char)
  }

  setPassword(pass)
}, [length, numberAllowed, charAllowed])

const copyPasswordToClipboard = useCallback(()=> {passwordRef.current?.select();
  passwordRef.current?.setSelectionRange(0,999);
   window.navigator.clipboard.writeText(password)},[password])

useEffect(() => {passwordGenerator()},[length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
      <div className=' mt-50 w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-8  text-orange-500 bg-gray-500'>
        <h1 className='text-white text-center my-3'>Password genrator</h1>
        <div className="flex shadow rounded-lg overflow-hidden bg-white mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button
          onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
          >
            Copy
          </button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range"
              min={6}
              max={100} 
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setlength(e.target.value) }}
            />
            <label >Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => { setNumberAllowed((prev) => !prev); }}
            />
            <label htmlFor="numberInput ">Number</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => { setCharAllowed((prev) => !prev); }}
            />
            <label htmlFor="characterInput ">Charaters</label>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
