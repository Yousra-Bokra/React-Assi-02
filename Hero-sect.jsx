import redleave from "../assets/images/landing-slider-img-5.png";
import cloud from "../assets/images/cloud.png";
import cycle from "../assets/images/cycle.png";
import bird from "../assets/images/bird.png";

function Herosect() {
    return (

        <>
            <div className="fixed-buttons">
                <button className="related">RELATED</button>
                <button className="buy">BUY NOW</button>
            </div>

            <section className="hero">
                
                <img src={bird} className="bird animate-up delay-3" />
                
                <img src={cloud} className="cloud left animate-up delay-2" />
                
                <div className="content">
                    <div className="title">
                        <h1>Mare'e</h1>
                        <img src={redleave} className="leaf animate-leaf" />
                    </div>

                    <p className="hero-desc">
                        Welcome to Mare'e, a brand new illustration & design portfolio <br></br>
                        just waiting for your work to start populating its templates!
                    </p>

                    <button className="purchase">PURCHASE</button>
                </div>

                <img src={cycle} className="cycle animate-up delay-4" />
            </section>
        </>


    )
}

export default Herosect;