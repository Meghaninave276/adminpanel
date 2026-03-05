import axios from 'axios'
import React, { useEffect, useState } from 'react'
import api from '../../api/api';
import {useNavigate} from 'react-router-dom'

export default function Addemp() {
    const navigate=useNavigate();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        handlealluser();
    },[])
    const handlealluser=async()=>{
       try
       {
         const res=await api.get(`${api}/admin/getuser`);
         if(res.data.status)
         {
          console.log(res.data.users)


            setUsers(res.data.users);
         }

       }
       catch(err)
       {
        alert(err.message);
       }

    }
    const handleaddemp=async()=>{
       try
       {
         const res= await api.post(`${api}/auth/signup`,{email,password})
         if(res.data.status)
         {
            alert("employee added sucessfully");
            handlealluser();
         }

       }
       catch(err)
       {
        alert(err.message)
       }
    }
    const handledeleteemp=async(id)=>{
       try
       {
         const res= await api.delete(`${api}/admin/deleteuser?id=${id}`)
         if(res.data.status)
         {
            alert(res.data.message);
            handlealluser();
           
         }

       }
       catch(err)
       {
        alert(err.message)
       }
    }
  return (
    <div className='container'>
        <div>
            <div className="mb-3">
  <label htmlFor="email" className="form-label">Email address</label>
  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}  className="form-control" id="email" placeholder="name@example.com"/>
</div>
   <div class="mb-3">
  <label htmlFor="password" className="form-label">password</label>
  <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="form-control" id="password" placeholder="name@example.com"/>
</div>
        <div>
            <button onClick={handleaddemp} className='btn btn-primary'>Add emp</button>
        </div>


        </div>
        <div>
            <table className='table table-hover'>
                <thead>
                    <tr>
                         <th scope="col">#</th>
                        <th scope="col">Name</th>
                                <th scope="col">Email</th>
                                <th scope="col">Role</th>
                                <th scope="col">Action</th>

                    </tr>

                </thead>
                 <tbody>
                           {
                            users.map((user,i)=>(
                                 <tr key={i}>
                                <th scope="row">{i+1}</th>
                                  <td>{user.name?user.name:"not asssign"}</td>
                                <td>{user.user?.email ?? "not assign"}</td>
                                <td>{user.user?.role ?? "not assign"}</td>

                                <td><div className='d-flex gap-3'>
                                    <button onClick={()=>{
                                        navigate("/editemp", { state: user.user });


                                    }} className='btn btn-warning'>Edit</button>
                                    <button onClick={()=>handledeleteemp(user._id)} className='btn btn-danger'>delete</button>
                                </div></td>
                            </tr>

                            ))
                           }

                        </tbody>
            </table>

        </div>
    </div>
  )
}

