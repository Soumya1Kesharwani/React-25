const Form=()=>{

    const submit=(event)=>{
        event.preventDefault()
        console.log(event.target.value)
    }
    return(
        <div>
            <form onSubmit={submit}>
                <input placeholder="write something" />
                <button>Submit</button>
            </form>
        </div>
    )
}
export default Form     