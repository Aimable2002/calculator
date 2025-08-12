import { map_col } from "../utilis/decla"
import { useState } from "react"
import { Calculations} from '../utilis/decla'

const calcu = () => {
    const [isPlus, setIsPlus] = useState<boolean>(true)
    const [display, setDisplay] = useState<number | string>('0')
  return (
    <div className="fixed w-screen h-screen">
        <div className="answer-display bg-gray-500 px-4 py-6 h-[30%] flex items-center justify-end">
            <h1 className="text-4xl text-white self-center">{display}</h1>
        </div>
        <div className="gridding-area grid grid-cols-4 border-black h-[70%]">
            {map_col.flat().map((b, i) =>{ return(
                <div onClick={(e) => Calculations(e, b, setDisplay) }
                key={i} className={` ${(i + 1) % 4 === 0 ? 'bg-amber-500' : 'bg-amber-50'}
                    ${i === 16 ? 'col-span-2' : ''}
                 text-center p-6 border border-black cursor-pointer`}>
                    {b}
                </div>
            )})}
        </div>
    </div>
  )
}

export default calcu

