import React, { useState } from "react";

export default function ComposantAvecFormV2() {
  const [inputs, setInputs] = useState({ name: "" });
  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Vous avez entré", inputs);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Enter your name:</label>
        <input type="text" name="name" value={inputs.name} onChange={handleChange} />
        <input type="submit" />
      </form>
      {inputs.name && <p>Vous avez entré : {inputs.name}</p>}
    </>
  );
}
