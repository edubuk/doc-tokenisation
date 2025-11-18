//import Navbar from "../pages/Navbar"

const Layout = ({children}: {children: React.ReactNode}) => {
    return (
        <div>
            <main>{children}</main>
        </div>
    )
}

export default Layout