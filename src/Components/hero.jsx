import './hero.css'

function Hero(){
    return (
        <div className='hero'>
            <div className='text'>
                <h2>Find products you love</h2>
                <p>Discover our latest products at amazing prices!</p>
                <button>Shop Now</button>

            </div>
            <div className='hero-img'>
                <img src='src/assets/hero.png'></img>
            </div>


        </div>
    )
}


export default Hero;
