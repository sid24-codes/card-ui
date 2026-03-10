

const ImageDiv = ({ image }) => {
    return (
        <div>
            <img className='flex-1 h-[120px] w-[170px] object-fill rounded-xl'
                src={image} alt="" />
        </div>
    )
}

export default ImageDiv
