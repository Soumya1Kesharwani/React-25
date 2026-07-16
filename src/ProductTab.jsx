import Product from './Product.jsx'

const ProductTab=()=>{
    let styles={display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center"}
   return(
        <div style={styles}>
          
            <Product title="Electronic" idx={0}/>                               
            <Product title="Groceries" idx={1}/>
            <Product title="Vegetables" idx={2}/>
            <Product title="fruits" idx={3}/> 
        </div>
    )
}

export default ProductTab                  