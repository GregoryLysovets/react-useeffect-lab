import React, { useState, useEffect } from "react";

function ColorBlock() {
  const [color, setColor] = useState("red");

  const changeColor = () => {
    setColor(color === "red" ? "blue" : "red");
  };

  useEffect(() => {
    console.log("Поточний колір блока:", color);
  }, [color]);

  const blockStyle = {
    width: "200px",
    height: "200px",
    backgroundColor: color,
    margin: "20px auto",
    borderRadius: "12px",
    border: "2px solid black",
  };

  return (
    <div className="container">
      <h2>Лабораторна робота №14</h2>
      <div style={blockStyle}></div>
      <button onClick={changeColor}>Змінити колір</button>
    </div>
  );
}

export default ColorBlock;