import { useContext } from "react";
import "./ErrorBlock.css";
import { MyContext } from "./MyContext";

function ErrorBlock() {
    const {errorMessage, setErrorMessage} = useContext(MyContext);

    const closeAlert = () => {
        console.log("Alert Closed");
        setErrorMessage("");
    }

    return (
        <>
        {errorMessage && (
        <div className="error-block" role="alert">
            <span className="errorMessage"><i className="fa-solid fa-circle-exclamation"></i>&nbsp;{errorMessage}</span>

            <span className="dismissIcon" onClick={closeAlert}><i className="fa-solid fa-xmark"></i></span>
        </div>
        )}
        </>
    );
}

export default ErrorBlock;