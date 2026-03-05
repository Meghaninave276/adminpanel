import React, { useState } from 'react'
import { useEffect } from 'react';
import Home from './Home/Home';
import Signin from './Signin/Signin';
import api from '../api/api';


export default function Verifylogin({children}) {
    const [islogin,setIslogin]=useState(false)
    useEffect(()=>{
        Checklogin();
    },[])
     const Checklogin=async()=>{
          console.log("-----------------------");
    
          try
          {
             const res = await api.get(`${api}/admin/getcurrentuser`)
             if(res.data.user.role=="admin")
             {
                console.log(res.data.user);
                setIslogin(true)
              
    
             }
             else
             {
                 setIslogin(false)
             }
    
          }
          catch(err)
          {
    
             setIslogin(false)
          }
       }
  return (
   islogin?children:<Signin/>
  )
}

