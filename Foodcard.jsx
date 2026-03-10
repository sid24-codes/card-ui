import React from 'react'
import ImageDiv from './ImageDiv'
import Details from './Details'
import Stock from './Stock'

// accept destructured props coming from App via Card
const Foodcard = ({ foodName, image, price, stock, color, ingredients }) => {
    return (
        <div className='flex justify-center gap-5'>
            <ImageDiv image={image} />
            <Details
                foodName={foodName}
                ingredients={ingredients}
                price={price}
                color={color}
            />
            <Stock stock={stock} />
        </div>
    )
}

export default Foodcard
