import './task1.css'
import profilePic from "../assets/profileWhite.jpeg";


function Task1() {
    return (
        <div id="parent">
            <div id="one">
                <h1  >CSS Styling Challenge </h1>
                <h4 >Create a profile card to Match this Design</h4>
            </div>
            <div id="two">
                <img style={{ borderRadius: "50%", width: "100px", height: "100px", margin: "0" }} src={profilePic} alt="" />
                <h5 style={{ margin: "3px", fontSize: "15px" }}>Ch.Mahesh</h5>
                <hr className="light"></hr>
                <p style={{ marginTop: "3px", fontSize: "10px" }}>Frontend Developer</p>
                <hr className="light"></hr>
                <p style={{ marginTop: "3px", fontSize: "10px" }}>
                    <strong >Skills:</strong> ReactJS
                </p>
                <button style={{ borderRadius: "14px", background: "linear-gradient(90deg, #6a00ff, #8f4cff)" }}>Follow</button>
            </div>

            <div className="container">
                <div className="div1">
                    <h3 style={{ margin: "0", fontSize: "10px", background: "red",color:"white" ,padding:"5px"}}>Task 1: Inline Styling</h3>
                    <ul style={{ fontSize: "7px" }}>
                        <li>Use in JSX</li>
                        <li>Directly in the code</li>
                    </ul>
                </div>
                <div className="div1">
                    <h3 style={{ margin: "0", fontSize: "10px", background: "orange" ,color:"white",padding:"5px"}}>Task 2: Object Styles</h3>
                    <ul style={{ fontSize: "7px" }}>
                        <li>Create a Styles Object</li>
                        <li>Reuse in Multiple Elements</li>
                    </ul>
                </div>
                <div className="div1">
                    <h3 style={{ margin: "0", fontSize: "10px", background: "green",color:"white",padding:"5px"}}>Task 3: External CSS</h3>
                    <ul style={{ fontSize: "7px" }}>
                        <li>Use a CSS file</li>
                        <li>Add Hover Effects</li>
                    </ul>
                </div>
            </div>

        </div>
    )
}
export default Task1;