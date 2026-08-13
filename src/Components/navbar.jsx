import './navbar.css'

function Navbar(){
    return (
            <div className='navbar'>
                <div className='logo'>
                    <h2>ShopEasy</h2>
                </div>
                <div className='menu'>
                    <ul>
                        <li><a>Home</a></li>
                        <li><a>Products</a></li>
                        <li><a>About</a></li>
                        <li><a>Contact</a></li>
                        <li><a>My Home</a></li>
                    </ul>
                </div>
                <div className='login'>
                    <button type="submit">Login</button>
                </div>

            </div>
            )
}

export default Navbar;