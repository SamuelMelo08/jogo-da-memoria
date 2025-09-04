export type Card = {

    id: number;
    imageFliped: string;
    image: string;
    fliped: boolean;
    matched: boolean
    func: (id: number) => void;

}


export default function Card({id, imageFliped, image, fliped, func}: Card) {


    return (

        <div className="w-22 h-32 perspective" onClick={() => func(id)}>

            <div className={`relative w-full h-full duration-500 transform-style-preserve-3d ${fliped ? "rotate-y-180" : ""}`}>
                
                {/* Frente */}
                <div className="absolute w-full h-full rounded backface-hidden bg-center bg-contain bg-no-repeat" 
                     style={{ backgroundImage: `url(${imageFliped})` }}>
                </div>

                {/* Verso */}
                <div className="absolute w-full h-full rounded bg-gray-200 backface-hidden rotate-y-180 bg-center bg-contain bg-no-repeat" 
                     style={{ backgroundImage: `url(${image})` }}>
                </div>

            </div>

        </div>

    )

}