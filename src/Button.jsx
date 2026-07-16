const printHello=(event)=>{
    console.log(event)
    console.log("Hello")
}

const printHellos=()=>{
    console.log("Hellos")
}

const Button=()=>{
    return (
        <div>
         <button onClick={printHello}>Click me!</button>
         <button onMouseOver={printHellos}>Click me!</button>
        </div>
    )
}


export default Button