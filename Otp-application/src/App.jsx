import { useState, useRef, useEffect } from 'react'
import { OtpInput } from './components/OtpInput';
import './App.css'

function App() {
  const [otp, setOtp] = useState([])
  const [isFilled, setIsFilled] = useState(false);
  const inputs = useRef([]);

  useEffect(() => {
    if (otp.length === 6 && otp.every((value) => value !== "")) {
      console.log("otp entered")
    }
  }, [otp])

  function verifyOtp() {
    console.log('otp verified');
  }

  function resetOtp() {
    setOtp([]);
    setIsFilled(false);
    inputs.current[0].focus();
  }



  return (
    <>
      <h1 className='otp-text'>Enter OTP</h1>

      <OtpInput otp={otp} setOtp={setOtp} setIsFilled={setIsFilled} inputs={inputs} />

        <button className="verify-button" disabled={!isFilled}
          onClick={verifyOtp}
        >Verify</button>
        <button className="reset-button"
          onClick={() => resetOtp()}
        >Reset</button>
      </>
  )
}

export default App
