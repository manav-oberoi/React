import React from "react";

const Map = () => {
  const items = ["Sundram", "Manav", "Anuj"];
  return (
    <div>
      <h1>Hello</h1>
      {items.map((data,index) => (
        <div key={index}>
          <li>{data}</li>
        </div>
      ))}
    </div>
  );
};

export default Map;
