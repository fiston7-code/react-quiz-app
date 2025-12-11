type FooterProps = {
    children:React.ReactNode; 

}

function Footer({children}: FooterProps){
    return(
        <div>
            {children}
        </div>
    )
}
export default Footer