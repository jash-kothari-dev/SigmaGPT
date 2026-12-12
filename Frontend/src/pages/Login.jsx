import "./Signup.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../context/MyContext";
import { v4 as uuidv4 } from 'uuid';
import Alerts from "../components/Alerts";
import Navbar from "../components/Navbar";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

function Login() {
    let [user, setUser] = useState({
        username: "",
        password: "",
    });

    const { setErrorMessage, setCurrUser, setSuccessMessage, setNewChat, setPrompt, setReply, setPrevChats, setCurrThreadId } = useContext(MyContext);
    const navigate = useNavigate();

    const handleInputChange = (event) => {
        let fieldName = event.target.name;
        let newValue = event.target.value;

        setUser((currData) => ({
            ...currData,
            [fieldName] : newValue,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user),
            credentials: "include"
        };
        try {
            const jsonResponse = await fetch("http://localhost:8080/api/login", options);
            const response = await jsonResponse.json();
            
            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            console.log(response.user);

            setUser({
                username: "",
                password: "",
            });

            navigate("/");
            setCurrUser(response.user);
            setSuccessMessage("Welcome Again to SigmaGPT");

            // Reset Chat State
            setPrompt("");
            setReply(null);
            setPrevChats([]);
            setNewChat(true);
            setCurrThreadId(uuidv4());
            setErrorMessage("");
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        // <div className="signup-container">
        //     <Navbar></Navbar>

        //     <ErrorBlock></ErrorBlock>

        //     <div className="signup-form">
        //         <h2>Login</h2>
        //         <form onSubmit={handleSubmit}>

        //             <label htmlFor="username">Username</label>
        //             <br />
        //             <input 
        //                 type="text" 
        //                 name="username" 
        //                 id="username" 
        //                 placeholder="Username" 
        //                 value={user.username}
        //                 onChange={handleInputChange}
        //                 required/>
        //             <br /><br /><br />
                    
        //             <label htmlFor="password">Password</label>
        //             <br />
        //             <input 
        //                 type="password" 
        //                 name="password" 
        //                 id="password" 
        //                 placeholder="Password" 
        //                 value={user.password}
        //                 onChange={handleInputChange}
        //                 required/>
        //             <br /><br /><br />
                    
        //             <button type="submit">Login</button>
        //         </form>
        //     </div>
        // </div>

        <Box sx={{ width: "100%", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <Navbar></Navbar>
            <Box sx={{ 
                width: "100%", 
                minWidth: 0, 
                flexGrow: 1, 
                display: "flex", 
                flexDirection: "column", 
                justifyContent: "center", 
                alignItems: "center", 
                boxSizing: "border-box",
                p : 2
                }}>

                <Box sx={{mb : 3}}>
                    <Alerts></Alerts>
                </Box>

                <Card sx={{width: "100%", maxWidth: 500, boxSizing : "border-box", p : 2}}>
                    
                    <CardContent>
                        <Typography variant="h5" sx={{mb : 3}}>Login</Typography>
                        
                        <Stack component="form" spacing={4} onSubmit={handleSubmit}>
                            <TextField
                                required
                                id="outlined-required"
                                label="Username"
                                name="username"
                                value={user.username}
                                onChange={handleInputChange}
                                type="text"
                                fullWidth
                            />
                            <TextField
                                required
                                id="outlined-required"
                                label="Password"
                                name="password"
                                value={user.password}
                                onChange={handleInputChange}
                                type="password"
                                fullWidth
                            />

                            <Button type="submit" color="success" variant="contained" >Login</Button>
                        </Stack>

                    </CardContent>

                </Card>
                
            </Box>
        </Box>
    );
}

export default Login;