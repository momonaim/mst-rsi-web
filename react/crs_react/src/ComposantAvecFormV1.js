import React, { useState } from "react";

export default function ComposantAvecFormV1() {
  const [name, setName] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Vous avez entré", name);
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>Enter your name:</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
        <input type="submit"/>
      </form>
      {name && <p>Vous avez entré : {name}</p>}
    </>
  );
}
