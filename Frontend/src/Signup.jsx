import "./Signup.css";
import { MyContext } from "./MyContext";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorBlock from "./ErrorBlock";

function Signup() {
    let [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
    });

    const {setErrorMessage, setCurrUser} = useContext(MyContext);
    const navigate = useNavigate();

    const handleInputChange = (event) => {
        let fieldName = event.target.name;
        let newValue = event.target.value;

        setUser((currData) => {
            currData[fieldName] = newValue;
            return {...currData};
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({user}),
            credentials: "include"
        };

        try {
            const jsonResponse = await fetch("http://localhost:8080/signup", options);
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }
            
            console.log(response.user);

            setUser({
                username: "",
                email: "",
                password: "",
            });

            navigate("/");
            setCurrUser(response.user);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        <div className="signup-container">

            <ErrorBlock></ErrorBlock>

            <div className="signup-form">
                <h2>Sign Up</h2>
                <form onSubmit={handleSubmit}>

                    <label htmlFor="username">Username</label>
                    <br />
                    <input 
                        type="text" 
                        name="username" 
                        id="username" 
                        placeholder="Username" 
                        value={user.username}
                        onChange={handleInputChange}
                        required/>
                    <br /><br /><br />
                    
                    <label htmlFor="email">Email</label>
                    <br />
                    <input 
                        type="email" 
                        name="email" 
                        id="email" 
                        placeholder="Email" 
                        value={user.email}
                        onChange={handleInputChange}
                        required/>
                    <br /><br /><br />
                    
                    <label htmlFor="password">Password</label>
                    <br />
                    <input 
                        type="password" 
                        name="password" 
                        id="password" 
                        placeholder="Password" 
                        value={user.password}
                        onChange={handleInputChange}
                        required/>
                    <br /><br /><br />
                    
                    <button type="submit">Sign Up</button>
                </form>
            </div>
        </div>
    );
}

export default Signup;