
import Foodcard from './Foodcard'

// Card should accept the props passed from App and forward them to Foodcard
const Card = (props) => {
    return (
        <div className="h-[150px] w-[600px] p-2 flex-wrap overflow-hidden
        flex justify-evenly
         shrink-0 rounded-2xl bg-slate-200">
            <Foodcard {...props} />
        </div>
    )
}

export default Card
