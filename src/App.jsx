import { useState, useRef } from "react";
import "./styles.css";

import React from "react";
import Message from "./components/Message";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  const passCode = "1001";

  const [userInput, setUserInput] = useState({
    charOne: "",
    charTwo: "",
    charThree: "",
    charFour: "",
  });

  const inputRefs = {
    charOne: useRef(null),
    charTwo: useRef(null),
    charThree: useRef(null),
    charFour: useRef(null),
  };

  const [verified, setVerified] = useState(undefined);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setUserInput((prev) => ({
  //     ...prev,
  //     [name]: value.slice(0, 1),
  //   }));
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const trimmedValue = value.slice(0, 1);

    setUserInput((prev) => ({
      ...prev,
      [name]: trimmedValue,
    }));

    //input değiştirme
    if (trimmedValue) {
      const inputOrder = ["charOne", "charTwo", "charThree", "charFour"];
      const currentIndex = inputOrder.indexOf(name);
      const nextInput = inputOrder[currentIndex + 1];

      if (nextInput) {
        inputRefs[nextInput].current?.focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredCode = Object.values(userInput).join("");

    if (enteredCode === passCode) {
      setVerified(true);
    } else {
      setVerified(false);
      setUserInput({
        charOne: "",
        charTwo: "",
        charThree: "",
        charFour: "",
      });
    }
  };

  return (
    <div className="wrapper">
      <Header />

      <form onSubmit={handleSubmit}>
        <Message status={verified} />

        <div>
          <input
            required
            type="password"
            name="charOne"
            maxLength="1"
            value={userInput.charOne}
            onChange={handleChange}
            ref={inputRefs.charOne}
          />

          <input
            required
            type="password"
            name="charTwo"
            maxLength="1"
            value={userInput.charTwo}
            onChange={handleChange}
            ref={inputRefs.charTwo}
          />

          <input
            required
            type="password"
            name="charThree"
            maxLength="1"
            value={userInput.charThree}
            onChange={handleChange}
            ref={inputRefs.charThree}
          />

          <input
            required
            type="password"
            name="charFour"
            maxLength="1"
            value={userInput.charFour}
            onChange={handleChange}
            ref={inputRefs.charFour}
          />
        </div>

        <button disabled={verified}>Gönder</button>
      </form>

      <Footer />
    </div>
  );
}
