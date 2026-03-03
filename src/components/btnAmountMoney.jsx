const BtnAmountMoney = (props)=>{
    return(
        <>
            <button className={`text-white bg-gradient-to-r
            from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br
            focus:ring-4 focus:outline-none ${props.float}
            font-extrabold text-2xl rounded-2xl px-5 py-2.5 text-center mb-2`}

            onClick={props.fn}

            >{props.sign}</button>  
        </>
    )

}

export {
    BtnAmountMoney
}