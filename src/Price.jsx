
const Price=(props)=>{
    const {oldPrices,newPrices}=props
    let styles={
        textDecorationLine:"line-through"
    }
    let backStyle={
        backgroundColor:"#e0c367",
        innerHeight:"30px",
        display:"flex",
        justifyContent:"center"
    }
    return(
        <div style={backStyle}>
         <p style={styles}>{oldPrices}</p>
         <p style={{fontWeight:"bold"}}>{newPrices}</p>
        </div>
    )
}



export default Price