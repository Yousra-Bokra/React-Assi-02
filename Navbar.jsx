import { SiEnvato } from "react-icons/si";

function Navbar() {
    return (
        <div>
            <div className="bg-color">
                <div className="head-btn">
                    <h4><SiEnvato color="rgb(135, 184, 61)" /><span className="bold">envato</span> 
                    <span className="market">market</span></h4>
                    <button className="btn">Buy now</button>
                </div>
            </div>
        </div>
    )
}

export default Navbar;