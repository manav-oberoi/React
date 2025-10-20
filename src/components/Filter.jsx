import React from 'react'

const Filter = () => {
    const users = [
        {id:1,name:'manav',active:true},
        {id:2,name:'anuj',active:true},
        {id:3,name:'sundram',active:false},
        {id:4,name:'viren',active:true},
        {id:5,name:'vishal',active:false}
    ]

    const activeUser = users.filter((user)=>user.active)
    console.log(activeUser);
  return (
    <div>
      <ul>
        {activeUser.map((data)=><li key={data.id}>{data.name}</li>)}
      </ul>
    </div>
  )
}

export default Filter
