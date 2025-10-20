import React from 'react'

const Person = ({name,age,address}) => {
  const showAlert = () => {
    alert('This is alert')
  }
  const myStyle = {
    backgroundColor:'wheat',
      color:'black',
      padding:'10px',
      margin:'10px',
      borderRadius:'15px',
      border:'2px solid red'
  }
  return (
    <div onMouseOver={showAlert} style={myStyle}>
      <h1>Name : {name}</h1>
      <h2>Age : {age}</h2>
      <h2>Address : {address}</h2>

      {address ? <p>Address : {address}</p> :"address not provide"}
    </div>
  )
}

export default Person;
