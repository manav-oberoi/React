import React from 'react'
import Person from "./components/Person";
import Counter from "./components/counter";
import Map from "./components/Map";
import Filter from "./components/Filter";
import UseEffectComponent from "./components/UseEffect";
import FetchData from "./components/fetchData";
import FetchDataFromAPI from "./components/fetchData";
import HandleForm from "./components/HandleForm";

const Render = () => {
    const handleClick = (data) => {
        alert("button was clicked" + data);
    };
  return (
    <div>
      {/* // <div>
    //   <Person name='Manav' age={23} address='ynr'/>
    //   <Person name='viren' age={22} />
    //   <Person name='anuj' age={23} />

    //   <button onClick={()=>handleClick(27)}>click me</button>
    // </div> */}
      {/* <Counter /> */}
      {/* <Map /> */}
      {/* <Filter /> */}
      {/* <UseEffectComponent /> */}
      {/* <FetchDataFromAPI /> */}
      <HandleForm />
    </div>
  )
}

export default Render
