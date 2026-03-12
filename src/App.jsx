import React, { useState } from 'react'

const App = () => {
  let [data, setdata] = useState([
    {
      id: 1,
      name: "Abdulloh",
      age: 21,
      email: "abdu@gmail.com",
      status: true,
    },
    {
      id: 2,
      name: "Abdulloh",
      age: 21,
      email: "abdu@gmail.com",
      status: false,
    },
  ])

  let handlesubmit = ((event) => {
    event.preventDefault()
    let obj = {
      id:new Date(),
      name: event.target["inpname"].value,
      age: event.target["inpage"].value,
      email: event.target["inpemail"].value,
      status: event.target["selstatus"].value == "active",
    }
    setdata([...data, obj])
  })

  let deleteuser = ((id) => {
    let newdata = data.filter((user) => user.id != id)
    setdata(newdata)
  })
  let chechstat=(id)=>{
    let change = data.map((user)=>{
      if(user.id == id){
        return{
          ...user,
          status:!user.status
        }
      }
      return user
    })
    setdata(change)
  }

  return (
    <>
      <div>
        <form onSubmit={handlesubmit} action="" className='flex gap-2 items-center mt-10'>
          <input name='inpname' className='border p-2 rounded-2xl' type="text" placeholder='Name' />
          <input name='inpage' className='border p-2 rounded-2xl' type="text" placeholder='Age' />
          <input name='inpemail' className='border p-2 rounded-2xl' type="text" placeholder='email' />
          <select className='border p-2 rounded-2xl' name="selstatus" id="">
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <button className='bg-[blue] p-2 rounded-2xl text-white px-5' type='submit'>Add new user</button>
        </form>
      </div>

      <table className='w-[70%] m-auto rounded-tl-2xl mt-5'>
        <thead>
          <tr>
            <th className='border text-start p-3 bg-[lightgray]'>Name</th>
            <th className='border text-start p-3 bg-[lightgray]'>Age</th>
            <th className='border text-start p-3 bg-[lightgray]'>Email</th>
            <th className='border text-start p-3 bg-[lightgray]'>Status</th>
            <th className='border text-start p-3 bg-[lightgray]'>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((user) => {
              return <tr key={user.id}>
                <td className='border text-start p-3'>{user.name}</td>
                <td className='border text-start p-3'>{user.age}</td>
                <td className='border text-start p-3'>{user.email}</td>
                <td className={`border text-start w-40 p-3 ${user.status ? "text-[green]" : "text-[red]"}`}>{user.status ? "Active" : "Inactive"}</td>
                <td className='border text-start p-3'>
                  <button onClick={() => deleteuser(user.id)}><svg className='w-5.5' xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                  </button>
                  <button><svg className='w-5.5' xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                  </svg>

                  </button>
                  <input onClick={()=>chechstat(user.id)} checked={user.status} type="checkbox" />
                </td>
              </tr>
            })
          }
        </tbody>
      </table>
    </>
  )
}

export default App
