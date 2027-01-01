import logo from "../foto/logo1.png"

function Header() {
    return(
        <>
        <section className="flex flex-row">
            <img src={logo} alt="logo" />

            <ul>
                <li>
                    <p>Who we are</p>
                </li>
                <li>
                    <p>Contacts</p>
                </li>
                <li>
                    <p>Menu</p>
                </li>
            </ul>

            <button type="button">Sign Up</button>
        </section>
        </>
    )
}

export default Header