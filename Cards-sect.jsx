import img1 from '../assets/images/maree.qodeinteractive.com_ (1).png'
import img2 from '../assets/images/maree.qodeinteractive.com_floating-portfolio_.png'
import img3 from '../assets/images/maree.qodeinteractive.com_portfolio-pinterest_ (1).png'
import img4 from '../assets/images/maree.qodeinteractive.com_animated-slider_.png'
import img5 from '../assets/images/maree.qodeinteractive.com_portfolio-metro_.png'
import img6 from '../assets/images/maree.qodeinteractive.com_portfolio-gallery_.png'

function Cardssect() {  
    return (
        <div className="cards-container">
            <div className="card">
                <div className="img-box">
                    <img src={img1} alt="portfolio"/>
                </div>
                <h3>Main Home</h3>
            </div>

            <div className="card">
                <div className="img-box">
                    <img
                        src={img2}
                        alt="portfolio"
                    />
                </div>
                <h3>Floating Portfolio</h3>
            </div>

            <div className="card">
                <div className="img-box">
                    <img
                        src={img3}
                        alt="portfolio"
                    />
                </div>
                <h3>Portfolio Pinterest</h3>
            </div>

            <div className="card">
                <div className="img-box">
                    <img
                        src={img4}
                        alt="portfolio"
                    />
                </div>
                <h3>Animated Slider</h3>
            </div>

            <div className="card">
                <div className="img-box">
                    <img
                        src={img5}
                        alt="portfolio"
                    />
                </div>
                <h3>Portfolio Metro</h3>
            </div>

            <div className="card">
                <div className="img-box">
                    <img
                        src={img6}
                        alt="portfolio"
                    />
                </div>
                <h3>Portfolio Gallery</h3>
            </div>
        </div>
    )
}

export default Cardssect;