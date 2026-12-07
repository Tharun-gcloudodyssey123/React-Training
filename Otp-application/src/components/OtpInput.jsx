import { useRef } from 'react';
import './OtpInput.css';

export function OtpInput({ otp, setOtp, setIsFilled }) {
    const inputs = useRef([]);
    const refInput = [0, 1, 2, 3, 4, 5];

    function handleInput(event, index) {

        const inputValue = event.target.value.replace(/[^0-9]/g, "");
        const updatedOtp = [...otp];
        updatedOtp[index] = inputValue;
        setOtp(updatedOtp);
        if (index < refInput.length - 1 && inputValue) {
            inputs.current[index + 1].focus();
        }

        if (!inputValue && index > 0) {
            inputs.current[index - 1].focus();
        }

        if (updatedOtp.length === 6 && updatedOtp.every((value) => value !== "")) {
            setIsFilled(true);
        }
    }

    function keyDown(event, index) {
        const inputValue = event.target.value.replace(/[^0-9]/g, "");
        if (event.key === 'ArrowRight') {
            inputs.current[index + 1]?.focus();
        } else if (event.key === 'ArrowLeft') {
            inputs.current[index - 1]?.focus();
        } else if (!inputValue && event.key === 'Backspace' && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    }

    function handlePasting(event) {
        event.preventDefault();
        const valuePasted = event.clipboardData.getData('text');

        const result = (valuePasted).split('')
        if (result.length === 6) {
            setOtp(result);
            inputs.current[5].focus();
            setIsFilled(true);
        } else if (result.length < 6) {
            setOtp(result);
            inputs.current[result.length].focus();
        } else {
            console.log('invalid otp');
        }
    }

    return (
        <div className="otp-container">

            {refInput.map((index) => {
                return (
                    <input key={index} ref={(element) => (inputs.current[index] = element)} className="otp-box" type="text" maxLength="1" inputMode="numeric"
                        value={otp[index] || ""} onChange={(e) => handleInput(e, index)}
                        autoFocus={index === 0} onPaste={(event) => { handlePasting(event, index) }}
                        onKeyDown={(event) => { keyDown(event, index) }} required />
                )
            })}
        </div>
    );
}

