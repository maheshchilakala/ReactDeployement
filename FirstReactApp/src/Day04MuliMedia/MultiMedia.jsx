import logo from "../assets/profile.jpg";
import Audio from "../assets/Audio.mp3";
import Video from "../assets/video.mp4";
export default function MultiMedia(){
    return (
       <>
        <img src={logo} alt="" width={170} height={200}></img><br></br><br></br>
        <audio controls>
            <source src={Audio} >
            </source>
        </audio>
        <br></br><br></br>
        <video controls >
            <source src={Video}>
            </source>
        </video>
       </>

    )
}