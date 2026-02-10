import React, { useState } from "react";
import { LC, NC, SC, UC } from "../../data/PassChar";

const PassGenerator = () => {
  const [uppercase, setUppercase] = useState(false);
  const [lowercase, setLowercase] = useState(false);
  const [number, setNumber] = useState(false);
  const [symbol, setSymbol] = useState(false);
  const [passwordlen, setPasswordlen] = useState(10);
  const [finalPass, setFinalPass] = useState("");

  const createPassword = () => {
    let finalPassword = "";
    let charSet = "";

    //means iss neechy wali line mai se koi b true mil gya tou logic lagana ha 
    if (uppercase || lowercase || number || symbol) {
      //agar uppercase true ha tou UC add krdo charSet mai
      if (uppercase) charSet += UC;
      //agar lowercase true ha tou LC add krdo charSet mai
      if (lowercase) charSet += LC;
      //agar number true ha tou NC add krdo charSet mai
      if (number) charSet += NC;
      //agar symbol true ha tou SC add krdo charSet mai
      if (symbol) charSet += SC;

      console.log(charSet)

      // ✅ Corrected line
      for (let i = 0; i < passwordlen; i++) {
        finalPassword += charSet.charAt(
          Math.floor(Math.random()*charSet.length)
        );
      }

      setFinalPass(finalPassword);
    } else {
      alert("Please select at least one checkbox");
    }
  };

  // ✅ Copy password to clipboard
  const copyPass = () => {
    if (finalPass) {
      navigator.clipboard.writeText(finalPass);
      alert("Password copied to clipboard!");
    } else {
      alert("Generate a password first!");
    }
  };

  return (
    <div className="bg-blue-950 h-screen w-full flex justify-center items-center">
      <div className="w-[350px] bg-violet-500 py-4 px-5 space-y-3 rounded-lg shadow-lg">
        <h2 className="text-center text-2xl text-black font-bold">
          Password Generator
        </h2>

        <div className="flex">
          <input
            readOnly
            value={finalPass}
            type="text"
            onChange={(e) => setFinalPass(e.target.value)}
            className="flex-grow bg-white border border-gray-400 rounded-l-sm px-3 py-2 focus:outline-none"
          />
          <button
            onClick={copyPass}
            className="bg-gray-200 text-black rounded-r-sm px-3 hover:bg-blue-600 hover:text-white transition-all"
          >
            Copy
          </button>
        </div>

        <div className="flex justify-between items-center py-2">
          <label>Password Length</label>
          <input
            className="bg-white w-[18%] py-1 text-center rounded"
            max={20}
            min={6}
            type="number"
            value={passwordlen}
            onChange={(e) => setPasswordlen(e.target.value)}
          />
        </div>

        <div className="flex justify-between">
          <label>Include uppercase letters</label>
          <input
            type="checkbox"
            checked={uppercase}
            onChange={() => setUppercase(!uppercase)}
          />
        </div>
        <div className="flex justify-between">
          <label>Include lowercase letters</label>
          <input
            type="checkbox"
            checked={lowercase}
            onChange={() => setLowercase(!lowercase)}
          />
        </div>
        <div className="flex justify-between">
          <label>Include numbers</label>
          <input
            type="checkbox"
            checked={number}
            onChange={() => setNumber(!number)}
          />
        </div>
        <div className="flex justify-between">
          <label>Include symbols</label>
          <input
            type="checkbox"
            checked={symbol}
            onChange={() => setSymbol(!symbol)}
          />
        </div>

        <button
          onClick={createPassword}
          className="w-full bg-white py-2 rounded-lg hover:bg-green-500 hover:text-white transition-all"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default PassGenerator;
