import image from '../assets/images/preview.themeforest.net_item_mare-illustration-and-design-portfolio-theme_full_screen_preview_24239874__ga=2.119830088.1138078492.1725803280-254302888.1725803280.png'

function Lastsect() {
    return (
        <div className="hero-container">

            
            <div className="hero-content">

                <p className="hero-desc">
                    Your brand new folio with a professional layout collection and quite a cheerful <span>personality</span>
                </p>

                <button className="purchase-btn">
                    PURCHASE
                </button>
                <br></br>

                <div className='center'>
                    <img src={image} alt="" />
                </div>
                
            </div>
        </div>
    )
}

export default Lastsect;