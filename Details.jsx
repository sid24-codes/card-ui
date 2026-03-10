

// destructure props for clarity and avoid undefined values
const Details = ({ foodName, ingredients, price, color }) => {
    return (
        <div className='flex justify-between
         flex-col pl-1.5 pb-2 flex-1'>
            <h1 className="text-left top-2 font-bold">{foodName}</h1>
            <p className="font-normal text-slate-400">{ingredients}</p>
            <h2 className="text-left top-2 
            font-bold text-cyan-500">{price} &#8377;</h2>
        </div>
    )
}

export default Details
