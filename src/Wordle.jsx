import { useEffect, useRef, useState } from "react";
import "./App.css";
import Dot from "./Dots";

const Wordle = () => {
  const URL = "/api/fe/wordle-words";

  const [letters, setLetters] = useState([["", "", "", "", ""]]);
  const [colors, setColors] = useState([[]]);
  const inputsRef = useRef([]);
  const [word, setWord] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(URL);
      const data = await response.json();
      setWord(data[Math.floor(Math.random() * data.length)]);
    };
    fetchData();
  }, []);

  const handleChange = (value, rowIndex, colIndex) => {
    if (!/^[a-zA-Z]?$/.test(value)) return;

    const newLetters = [...letters];
    newLetters[rowIndex][colIndex] = value;
    setLetters(newLetters);

    const flatIndex = rowIndex * 5 + colIndex;
    if (value && colIndex < 4) {
      inputsRef.current[flatIndex + 1]?.focus();
    }
  };

  const handleKeyDown = (e, rowIndex, colIndex) => {
    const flatIndex = rowIndex * 5 + colIndex;
    if(flatIndex%5===0) return;
    if (e.key === "Backspace" && !letters[rowIndex][colIndex] && flatIndex > 0) {
      inputsRef.current[flatIndex - 1]?.focus();
    }
  };

  const handleCheck = () => {
    const color = [];
    const currentRow = letters[count]; // first guess

    for (let i = 0; i < 5; i++) {
      if (currentRow[i].toLowerCase() === word[i].toLowerCase()) {
        color.push("green");
      } else {
        color.push("orange");
      }
    }
    setColors([...colors,color]);
    setLetters([...letters,["", "", "", "", ""]]);
    setCount(count+1);
  };

  return (
    <>
      <h1>Guess word</h1>

      <div style={{ display: "flex",flexDirection:"row",alignContent:"center", gap: "16px" }}>
        <div style={{display:"flex", flexDirection:"column", gap:"16px"}}>
        {/* Dots */}
          {colors.map((row, rowIndex) => (
            <div key={rowIndex} style={{ display: "flex", gap: "8px" }}>
                {row.map((color, i)=>(
                  <Dot key={i} color={color} />
                ))} 
            </div>
          ))}
        </div>

        {/* Inputs */}
          <div>
            {letters.map((row, rowIndex) => (
              <div
                key={rowIndex}
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
              >
                {row.map((letter, colIndex) => {
                  const flatIndex = rowIndex * 5 + colIndex;
                  return (
                    <input
                      key={colIndex}
                      ref={(el) => (inputsRef.current[flatIndex] = el)}
                      type="text"
                      maxLength={1}
                      value={letter}
                      onChange={(e) =>
                        handleChange(e.target.value, rowIndex, colIndex)
                      }
                      onKeyDown={(e) =>
                        handleKeyDown(e, rowIndex, colIndex)
                      }
                      style={{
                        width: 40,
                        height: 40,
                        textAlign: "center",
                        fontSize: 22,
                      }}
                    />
                  );
                })}

                {/* Show button only for the current row */}
                {rowIndex === count && (
                  <button onClick={handleCheck}>Check</button>
                )}
              </div>
            ))}
          </div>
      </div>
    </>
  );
}

export default Wordle