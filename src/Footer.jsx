function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer>
            <div>
            <p>derechos reservados {year}</p>
            </div>
        </footer>
    );
} 

export default Footer;
