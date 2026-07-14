import { useCallback, useEffect, useState } from 'react'
import "./App.css"

function App() {
  const [length, setLength] = useState(8);
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [specialCharAllowed, setSpecialCharAllowed] = useState(false);
  const [password, setPassword] = useState("hello");

  // without useCallback ==> new object of 'passwordGenerator' function is created everytime the App is rendered.
  // with useCallback ==> new object of 'passwordGenerator' function is created only when the dependencies are changed.
  const passwordGenerator = useCallback(() => {
    let str = "QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm";
    
    if(numbersAllowed) str += "1234567890";
    if(specialCharAllowed) str += "!@#$%^&*()";

    let pass = "";

    for(let i = 0; i < length; i++) {
      let idx = Math.floor(Math.random() * str.length);

      pass += str.charAt(idx);
    }

    setPassword(pass);

  }, [length, numbersAllowed, specialCharAllowed]);

  // call 'passwordGenerator' (or generate password) whenever its object reference is changed
  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
      <div>
        <p>Password: {password}</p>
        <button onClick={() => {window.navigator.clipboard.writeText(password)}} >Copy</button><br />

        <label>Length</label>
        <input 
          type="number" 
          min={6}
          max={20}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))} /><br />
        
        <input type="checkbox" checked={numbersAllowed} onChange={() => setNumbersAllowed((prev) => !prev)} />
        <label>Number</label><br />
        
        <input type="checkbox" checked={specialCharAllowed} onChange={() => setSpecialCharAllowed((prev) => !prev)} /> 
        <label>Special Characters</label><br /> 
      </div>
  )
}

export default App