import './Product.css'
import Price from './Price';

const Product=(props)=>{
    const {title,idx}=props;
    let oldPrices=['12,495','11,999','1,599','599'];
    let newPrices=['11,999','10,999','1499','299'];
    let Description=['8000DPI','DUrable','Ipad','Phonepedone']
    return(
        <div className='background'>   
      
            <h1>{title}</h1>
            <p>{Description[idx]}</p>
             <Price oldPrices={oldPrices[idx]}  newPrices={newPrices[idx]}/>
        </div>
    )
}
export default Product