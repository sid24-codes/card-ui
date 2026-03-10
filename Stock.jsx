import React from 'react'
import { RiDeleteBin5Line } from '@remixicon/react'

const Stock = ({ stock }) => {
    return (
        <div className='flex justify-center items-center flex-col gap-7 w-28 flex-1'>
            <div className='bg-slate-300 rounded-3xl p-1.5 pl-2'>
                <h3 className='text-xs text-center text-green-500'>In Stock: {stock}</h3>
            </div>
            <div className='bg-blue-600 p-1.5 rounded-full text-slate-300'>
                <RiDeleteBin5Line />
            </div>
        </div>
    )
}

export default Stock
