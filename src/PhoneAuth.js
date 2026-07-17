import React,{useState,useEffect} from "react";
import PhoneInput from "react-phone-input-2"
import "react-phone-input-2/lib/style.css";
import OtpInput from "otp-input-react";
import {auth} from "./firebase";
import {RecaptchaVerifier, signInWithPhoneNumber} from "firebase/auth";
import {useNavigate} from "react-router-dom"; // ✅ add this

export default function PhoneAuth() {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [showOtp, setShowOtp] = useState(false);
    const [loading, setLoading] = useState(false);

    const [resendTimer, setResendTimer] = useState(0);
    const navigate = useNavigate(); // ✅ navigation hook

    useEffect(() => {
        let interval;
        if (resendTimer > 0) {
            interval = setInterval(() => {
                setResendTimer((prev) => prev - 1);
            }, 1000);
        }
        return() => clearInterval(interval);
    }, [resendTimer]);

    const setUpRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth,
                "recaptcha-container",
                {
                    size:"invisible",
                    callback: () => {
                        console.log("reCAPTCHA verified");
                    },
                }
            );
        }
        return window.recaptchaVerifier;
    };

    const sendOtp = async (isResend = false) => {
        try {
            setLoading(true);
            const appVerifier = setUpRecaptcha();
            const confirmation = await signInWithPhoneNumber(auth, "+" + phone, appVerifier);
            window.confirmationResult = confirmation;
            setShowOtp(true);
            setLoading(false);
            if (isResend) {
                alert ("OTP resent successfully");
            }
            else {
                alert ("OTP sent successfully");
            }
            setResendTimer(30);
        } catch (err) {
            console.error(err);
            alert(err.message);
            setLoading(false);
        }
    };

    const verifyOtp = async() => {
        try{
            setLoading(true);
            const res = await window.confirmationResult.confirm(otp);
            console.log("User:", res.user);
            setLoading(false);

            // ✅ Redirect to Home page after successful verification
            navigate("/home");
        } catch (err) {
            console.error(err);
            alert("Invalid OTP");
            setLoading(false);
        }
    };

    return(
        <div className="p-4">
            {!showOtp ? (
                <>
                <PhoneInput
                country={"in"}
                value={phone}
                onChange={setPhone}
                />
                <div id="recaptcha-container"></div>
                <button onClick={() => sendOtp()} disabled={loading}>
                    {loading ? "sending..." : "send OTP"}
                </button>
                </>
            ): (
                <>
                <OtpInput
                value={otp}
                onChange={setOtp}
                OTPLength={6}
                otpType="number"
                authFocus
                />
                <button onClick={verifyOtp} disabled={loading}>
                    {loading ? "verifying..." : "verify OTP"}
                </button>

                <div className="mt-3">
                    {resendTimer > 0 ? (
                        <p>Resend OTP In {resendTimer}</p>
                    ) : (
                        <button onClick={() => sendOtp(true)} disabled={loading}>
                            Resend OTP
                        </button>
                    )}
                </div>
                </>
            )}
        </div>
    );
}