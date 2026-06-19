import React from "react";
import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(6);
  const [numAllow, setNumAllow] = useState(false);
  const [symbolAllow, setSymbolAllow] = useState(false);
  const [pass, setPass] = useState("");
  const passRef = useRef(null);

  const passMaker = useCallback(() => {
    let str = "";
    let char = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numAllow) char += "1234567890";
    if (symbolAllow) char += "!@#$%^&*(){}";

    for (let i = 1; i <= length; i++) {
      let random = Math.floor(Math.random() * char.length);
      str += char.charAt(random);
    }
    setPass(str);
  }, [length, numAllow, symbolAllow, setPass]);

  useEffect(() => {
    passMaker();
  }, [passMaker]);

  const copyPass = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(pass);
  }, [pass]);

  return (
    <>
      <div className="bg-black h-screen w-full py-5">
        <div className="bg-gray-800 w-md rounded p-4 mx-auto text-white text-center">
          <h1 className="mb-5 text-4xl font-bold">Password Generator</h1>
          <div className="flex justify-center items-center font-bold text-xl">
            <input
              type="text"
              readOnly
              value={pass}
              ref={passRef}
              className="outline-none bg-white rounded-l text-orange-700 px-4 py-2 cursor-pointer"
            ></input>
            <button
              className="rounded-r bg-blue-600 px-4 py-2 cursor-pointer active:opacity-50 "
              onClick={copyPass}
            >
              Copy
            </button>
          </div>
          <div className="flex justify-center items-center gap-4 my-5">
            <div>
              <input
                type="range"
                value={length}
                min={6}
                max={20}
                className="mr-4 h-1 accent-blue-600"
                onChange={(e) => setLength(e.target.value)}
              ></input>
              <label>Length :{length}</label>
            </div>
            <div>
              <input
                type="checkbox"
                className="mr-1 accent-blue-600"
                value={numAllow}
                onChange={() => setNumAllow((prev) => !prev)}
              ></input>
              <label>Number</label>
            </div>
            <div>
              <input
                type="checkbox"
                className="mr-1 accent-blue-600"
                value={symbolAllow}
                onChange={() => setSymbolAllow((prev) => !prev)}
              ></input>
              <label>Symbol</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
