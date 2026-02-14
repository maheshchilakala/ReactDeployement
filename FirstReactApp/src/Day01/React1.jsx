
let branch="CSE";
let college="Anurag"
let price=20;
let quantity=2;
let student={name:"Saii",age:20,marks:87};


function React1(){  
    let name="Rohith Sharma";
    let place="Mumbai";
    let result=student.marks >= 35 ? "Pass":"Fail";
    // if(student.marks<35){
    //    result="pass";
    //     }
    //     else{
    //         result="fail"
    //     }
    return(
    <>
     <center style={{ color: "#7FFFD4", fontSize: "18px" ,backgroundColor:"gray"}}>
     <h1>Hello My Name Is {name} and I from {place} <br ></br>
        <img src="https://admin.thecricketer.com/weblab/Sites/96c8b790-b593-bfda-0ba4-ecd3a9fdefc2/resources/images/site/sharmaheadshot-min.jpg" width={200}></img>
    </h1>
    <h2>I  hava Completed My B.Tech In the Branch of {branch} from {college} college</h2>
    <h3>I Bought Two Books Price is {price} and quantity is {quantity} and total is = {price*quantity}</h3>
    <h4>
        Name : {student.name}
        <br></br>
        Age : {student.age}
        <br></br>
        Result : {result}
    </h4>
   </center>
    </>
    )
}
export default React1;
 