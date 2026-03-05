import axios from 'axios';
import {useState} from 'react'
import OtpInput from 'react-otp-input';
import api from '../../api/api';
import {useLocation,useNavigate} from 'react-router-dom'

export default function Verifyotp() {
  const navigate=useNavigate();
  const {state}=useLocation();
  const [otp, setOtp] = useState('');
  const handleverifyotp=async()=>{
  try
  {
    const res=await api.post(`${api}/auth/verifyotp`,{email:state,otp:Number(otp), },{ withCredentials: true })
    if(res.data.status)
    {
      alert(res.data.message)
      navigate("/home");
    }

  }
  catch(err)
  {

    alert(res.message);
  }
  }
  return (
    <div>
      <div className="container">
      <OtpInput
        value={otp}
        onChange={setOtp}
        numInputs={6}
        renderInput={(props) => <input {...props} />}
        inputType="number"
      />
    </div>
    <button onClick={handleverifyotp}>verify</button>
    </div>
  )
}
