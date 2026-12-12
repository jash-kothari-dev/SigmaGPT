import "./Navbar.css";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "../context/MyContext.jsx";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { v4 as uuidv4 } from 'uuid';

function Navbar() {
    const navigate = useNavigate();
    const { currUser, setCurrUser, setSuccessMessage, setErrorMessage, setPrevChats, setNewChat, setAllThreads, setPrompt, setReply, setCurrThreadId } = useContext(MyContext);

    const handleLogout = async () => {
        try {
            const jsonResponse = await fetch("http://localhost:8080/api/logout", {method: "POST", credentials: "include"});
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong");
            }

            navigate("/");

            setAllThreads([]);
            setCurrUser(null);

            // Reset Chat State
            setPrompt("");
            setReply(null);
            setPrevChats([]);
            setNewChat(true);
            setCurrThreadId(uuidv4());
            setErrorMessage("");
            
            setSuccessMessage(response.success);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        // <div className="navbar">
        //     <span className="threadName">
        //         <Link to="/" style={{textDecoration:"none"}} >SigmaGPT</Link>
        //     </span>
        //     <div className="nav-options">
        //         {currUser ? (
        //             <><button onClick={handleLogout} >Logout</button> &nbsp; &nbsp; &nbsp; &nbsp;</>
        //         ) : (
        //             <>
        //                 <Link to="/signup" style={{textDecoration:"none"}} >SignUp</Link> &nbsp; &nbsp; &nbsp; &nbsp;
        //                 <Link to="/login" style={{textDecoration:"none"}} >Login</Link>
        //             </>
        //         )}

        //         {/* <div className="userIcon">
        //             <span><i className="fa-solid fa-user"></i></span>
        //         </div> */}
        //     </div>
        // </div>

        <Box sx={{ 
            width : "100%", 
            backgroundColor : "#000000", 
            // borderBottom: "2px solid ", 
            position: "sticky", 
            top : 0, 
            flexShrink : 0}}>

            <AppBar position="static" sx={{backgroundColor : "transparent"}}>
                
                <Toolbar variant="dense" sx={{ minHeight : 0, py : 0.5}}>
                
                <Typography variant="h6" component="div" align="left" sx={{ flexGrow: 1, pl: 0, fontWeight : 600, fontSize : "1rem" }}>
                    <Link to="/" style={{textDecoration : "none", color : "inherit"}}>
                        SigmaGPT
                    </Link>
                </Typography>
                
                {currUser ? (
                    <Button color="inherit" onClick={handleLogout} sx={{textTransform : "none"}}>Logout</Button>
                ) : (
                    <>
                        <Button color="inherit" component={Link} to="/signup" sx={{textTransform : "none"}}>SignUp</Button>
                        <Button color="inherit" component={Link} to="/login" sx={{textTransform : "none"}}>Login</Button>
                    </>
                )}

                </Toolbar>

            </AppBar>

        </Box>
    )
}

export default Navbar;
