import React, { useEffect, useState } from 'react'
import api from '../../api/api';
import { useLocation,useNavigate } from 'react-router-dom';
export default function Editemp() {
   const navigate = useNavigate();
   const [currentuser,setCurrentuser]=useState({
  _id: "",
  email: "",
  name: "",
  phone: "",
  address: "",
  education: "",
  age: "",
  exp: "",
  role: ""
});

  const {state}=useLocation();
 useEffect(() => {
  if (state) {
    setCurrentuser(state); // now state contains actual user fields
  }
}, [state]);


 
   const handleprofile = async () => {
  try {
   const res = await api.put(
  `${api}/admin/updateuser`,
  {
    email: currentuser.email,   // ✅ ADD THIS
    name: currentuser.name,
    phone: currentuser.phone,
    address: currentuser.address,
    education: currentuser.education,
    age: currentuser.age,
    exp: currentuser.exp,
    role: currentuser.role
  },
 
);


    alert(res.data.message);
    navigate("/addemp");
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};

  return (
    <div className='container'>
       <h2 className='text-center'>profile</h2>
       <div className='bg-primary d-flex justify-content-center p-2'>
        <img src="https://www.perfocal.com/blog/content/images/size/w960/2021/01/Perfocal_17-11-2019_TYWFAQ_100_standard-3.jpg" style={{height:"250px",width:"250px"}} className='rounded-circle bg-light' alt="" />

       </div>

        <div>
            <div className='d-flex gap-3'>
                  <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput2" className="form-label">Email address</label>
         <input type="email"  disabled={true} value={currentuser.email ?? "not assign"} className="form-control" id="exampleFormControlInput2" placeholder="enter email"/>
</div>
            <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput1" className="form-label">Name</label>
         <input type="text" className="form-control" value={currentuser.name ?? ""} onChange={(e)=>setCurrentuser({...currentuser,name:e.target.value})} id="exampleFormControlInput1" placeholder="enter your name"/>
</div>
 
            </div>
             <div className='d-flex gap-3'>
            <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput3" className="form-label">phone</label>
         <input type="text" value={currentuser.phone ?? ""} className="form-control" id="exampleFormControlInput3" onChange={(e)=>setCurrentuser({...currentuser,phone:e.target.value})} placeholder="enter your phone"/>
</div>
   <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput4" className="form-label"> address</label>
         <input type="text" value={currentuser.address ?? ""} className="form-control" onChange={(e)=>setCurrentuser({...currentuser,address:e.target.value})} id="exampleFormControlInput4" placeholder="enter your address"/>
</div>
            </div>

            <div className='d-flex gap-3'>
            <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput5" className="form-label">education</label>
         <input type="text" value={currentuser.education ?? ""} onChange={(e)=>setCurrentuser({...currentuser,education:e.target.value})} className="form-control" id="exampleFormControlInput5" placeholder="enter your education"/>
</div>
   <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput6" className="form-label"> age</label>
         <input type="number" value={currentuser.age ?? ""} onChange={(e)=>setCurrentuser({...currentuser,age:e.target.value})} className="form-control" id="exampleFormControlInput6" placeholder="enter your age"/>
</div>
            </div>

             <div className='d-flex gap-3'>
            <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput7" className="form-label">experiance</label>
         <input type="text" className="form-control" value={currentuser.exp ?? ""} onChange={(e)=>setCurrentuser({...currentuser,exp:e.target.value})} id="exampleFormControlInput7" placeholder="enter your experiance"/>
</div>
   <div className="mb-3 w-50">
            <label htmlFor="exampleFormControlInput8" className="form-label"> role</label>
         <input type="text" value={currentuser.role ?? ""} onChange={(e)=>setCurrentuser({...currentuser,role:e.target.value})} className="form-control" id="exampleFormControlInput8" placeholder="enter your role"/>
</div>
            </div>

        <div>
            <button onClick={handleprofile} className='btn btn-primary w-100'>update profile</button>
        </div>
        </div>




        
    </div>
  )
}
