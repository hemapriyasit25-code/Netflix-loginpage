import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Image from '../assets/net-img.jpg'

function Login() {

    const [rememberMe, setRememberMe] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [modalMessage, setModalMessage] = useState("");
    const [btnColor, setBtnColor] = useState("red");
    const [boxAnimate, setBoxAnimate] = useState(false); 

    
    const navigate = useNavigate();

    
    React.useEffect(() => {
        setTimeout(() => setBoxAnimate(true), 1000);
    }, []);

    const rememberme = () => {
        if (email === "" || password === "") {
            alert("Email or Password cannot be empty!");
            return;
        }

        if (!rememberMe) {
            alert("Please check 'Remember me' to login.");
            return false;
        }

        // USER LOGIN
        if (email === "user@gmail.com" && password === "2008") {
            setModalMessage("✅ Verified\nWelcome User");
            setShowModal(true);
            setTimeout(() => {
                setShowModal(false);
                navigate("/user");
            }, 2000);
            return;
        }

        // ADMIN LOGIN
        if (email === "admin@gmail.com" && password === "2007") {
            setModalMessage("✅ Verified Welcome Admin");
            setShowModal(true);
            setTimeout(() => {
                setShowModal(false);
                navigate("/admin");
            }, 2000);
            return;
        }

        // INVALID
        setModalMessage("❌ Invalid Email or Password!");
        setShowModal(true);
        setTimeout(() => setShowModal(false), 2000);
    };

    return (
        <>
            {/* SUCCESS / ERROR MODAL */}
            {showModal && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        height: "100%",
                        width: "100%",
                        backgroundColor: "rgba(0,0,0,0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 9999
                    }}
                >
                    <div
                        style={{
                            backgroundColor: "white",
                            padding: "30px",
                            borderRadius: "10px",
                            textAlign: "center",
                            fontSize: "25px",
                            boxShadow: "0px 0px 15px rgba(0,0,0,0.5)"
                        }}
                    >
                        {modalMessage}
                    </div>
                </div>
            )}

            {/* BACKGROUND */}
            <div
                style={{
                    backgroundImage: `url(${Image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "100vh",
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position:'fixed',
                    filter: showModal ? "blur(6px)" : "none",
                    transition: "filter 0.4s ease"
    
                }}
            >

                {/* LOGIN BOX  */}
                <div
                    style={{
                        border: "2px solid black",
                        height: "500px",
                        width: "500px",
                        textAlign: "center",
                        backgroundColor: "rgba(0,0,0,0.7)",
                        color: "#000",
                        paddingTop: "20px",
                        borderRadius: "12px",

                        /*  ANIMATION settings */
                        transform: boxAnimate ? "translateY(0)" : "translateY(220px)",
                        opacity: boxAnimate ? 1 : 0,
                        transition:
                            "transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.5s ease",
                    }}>
                    <p
                        style={{
                            fontSize: "50px",
                            color: "white",
                        }}>
                        Sign In
                    </p>

                    {/* EMAIL */}
                    <input
                        type="email"
                        placeholder="Enter Email ID"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            height: "60px",
                            width: "300px",
                            fontSize: "25px",
                            backgroundColor: "black",
                            color: "white",
                            border: "1px solid white",
                            borderRadius: "10px",
                        }}/>
                    <br />
                    <br />

                    {/* PASSWORD */}
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        style={{
                            height: "60px",
                            width: "300px",
                            fontSize: "25px",
                            backgroundColor: "black",
                            color: "white",
                            border: "1px solid white",
                            borderRadius: "10px",
                        }}/>
                    <br />
                    <br />

                    {/* REMEMBER ME */}
                    <p style={{ color: "pink" }}>
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            style={{
                                height: "15px",
                                width: "15px",
                                cursor: "pointer",
                                marginRight: "2px",
                            }}/>{" "}
                        Remember me
                    </p>

                    {/* SIGN IN BUTTON */}
                    <button
                        onClick={rememberme}
                        onMouseEnter={() => setBtnColor("hotpink")}
                        onMouseLeave={() => setBtnColor("red")}
                        style={{
                            height: "50px",
                            width: "310px",
                            fontSize: "25px",
                            backgroundColor: btnColor,
                            borderRadius: "15px",
                            color: "white",
                            cursor: "pointer",
                            border: "none",
                            transition: "all 0.3s ease",
                            transform:
                                btnColor === "hotpink" ? "scale(1.07)" : "scale(1)",
                        }}
                        onMouseDown={(e) => 
                        {
                            e.currentTarget.style.transform = "scale(0.95)";
                        }}
                        onMouseUp={(e) => 
                        {
                            e.currentTarget.style.transform = "scale(1.07)";
                        }}>
                        Sign In
                    </button>

                    {/* SIGNUP TEXT */}
                    <div style = 
                         {{ 
                             marginTop: "10px", 
                             textAlign: "center" 
                         }}>
                        <p style =
                            {{ 
                                 color: "white", 
                                 display: "inline", 
                                 marginRight: "5px" 
                            }}>New to Netflix?
                        </p>
                        <p style = 
                            {{ 
                                 color: "blue", 
                                 cursor: "pointer", 
                                 display: "inline" 
                            }}>Sign up now.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;
