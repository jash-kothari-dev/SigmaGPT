import { useContext } from "react";
import "./Alerts.css";
import { MyContext } from "../context/MyContext";
import Alert from '@mui/material/Alert';

function Alerts() {
    const {errorMessage, setErrorMessage, successMessage, setSuccessMessage} = useContext(MyContext);

    const closeErrorAlert = () => {
        console.log("Alert Closed");
        setErrorMessage("");
    }

    const closeSuccessAlert = () => {
        console.log("Success Alert Closed");
        setSuccessMessage("");
    }

    return (
        <>
        {errorMessage && (
        // <div className="error-block" role="alert">
        //     <span className="errorMessage"><i className="fa-solid fa-circle-exclamation"></i>&nbsp;{errorMessage}</span>

        //     <span className="dismissIcon" onClick={closeAlert}><i className="fa-solid fa-xmark"></i></span>
        // </div>
            <Alert severity="error" onClose={() => closeErrorAlert()} 
                sx={{
                    backgroundColor: "#303030",
                    color: "#FFFFFF",
                    borderRadius: 2,
                    py : 0.5,
                    "& .MuiAlert-message": {
                        color : "#FFFFFF",
                        fontSize : "1rem",
                        fontWeight : "550"
                    },
                    "& .MuiAlert-action": {
                        color: "#FFFFFF",
                    }
                }}
            >
                {errorMessage}
            </Alert>
        )}

        {successMessage && (
            <Alert severity="success" onClose={() => closeSuccessAlert()}
                sx={{
                    backgroundColor: "#303030",
                    color: "#FFFFFF",
                    borderRadius: 2,
                    py : 0.5,
                    "& .MuiAlert-message": {
                        color : "#FFFFFF",
                        fontSize : "1rem",
                        fontWeight : "550"
                    },
                    "& .MuiAlert-action": {
                        color: "#FFFFFF",
                    } 
                }}
            >
                {successMessage}
            </Alert>
        )}
        </>
    );
}

export default Alerts;