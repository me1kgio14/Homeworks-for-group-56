import { useNavigate } from "react-router";

const About = () =>{
    const navigation = useNavigate()

    return (
    <div>
        <h1>About</h1>
        <button onClick={() => navigation('/')}>Home</button>
    </div>
)

}
export default About;