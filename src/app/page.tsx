'use client'

import Card from "@/components/card";
import { useEffect, useState } from "react";

const cards = [
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        fliped: false,
        matched: false,   
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/godot/godot-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
        fliped: false,
        matched: false,   
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/godot/godot-original.svg",
        fliped: false,
        matched: false,
    },
    {
        imageFliped: "/card.png",
        image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
        fliped: false,
        matched: false,
    },
]

export default function Home() {
    const [listCards, setListCards] = useState(cards)
    const [start, setStart] = useState(false)
    const [winner, setWinner] = useState(false)
    const [selected, setSelected] = useState<number[]>([])
    const [temp, setTemp] = useState(0)
    const [points, setPoints] = useState(0)
    
    useEffect(() => {

        if (!start || winner) return

        const interval = setInterval(() => {

            setTemp((temp) => temp + 1)

        }, 1000)

        return () => clearInterval(interval) 

    }, [start, winner])

    useEffect(() => {

        const all = listCards.every((card) => card.matched)

        if (all) {
            setWinner(true)
            setTemp(temp)
        }

    }, [listCards])

    const handleRestart = () => {

        setStart(false)
        setTemp(0)
        setPoints(0)
        setWinner(false)
        setSelected([])

        setListCards(cards.map((card) => ({...card, fliped: false, matched: false})))

    }

    const handleStart = () => {

        setStart(true)

    }

    const handleClick = (id: number) => {

        //faz uma copia da lista e pega o card selecionado
        const newlist = [...listCards]
        const card = newlist[id]

        //faz as verificações de segurança
        if (card.fliped || card.matched || selected.length === 2 ) return
''
        //vira a carta
        card.fliped = !card.fliped

        //autualiza a lista de cartas selecionadas
        const newSelected = [...selected, id]
        setSelected(newSelected)

        //atualiza a lista de cartas com as modificações
        setListCards(newlist)
        
        //faz a verificação das cartas selecionadas
        if (newSelected.length === 2) {

            const first = newlist[newSelected[0]]
            const second = newlist[newSelected[1]]

            //verifica se as duas cartas selecionadas são iguais
            if (first.image === second.image) {

                first.matched = true
                second.matched = true
                
                setPoints(points + 1)
                setListCards([...newlist])
                setSelected([])

            } else {

                setTimeout(() => {

                    newlist[newSelected[0]].fliped = false
                    newlist[newSelected[1]].fliped = false
                
                    setListCards([...newlist])
                    setSelected([])
                }, 1000)

            }

        }

        
    }

    return (


        <div className="flex w-full h-screen justify-center items-center">

            <div className="flex h-[90%] w-1/2 shadow-md shadow-black/40 rounded-[20px]">

                <div className="flex flex-col w-2/5 h-full bg-[#092020] bg-cover bg-no-repeat bg-center rounded-l-[20px] p-4 gap-10">

                    {/* Título */}
                    <div className="flex justify-center items-center">

                        <h1 className="text-white text-[35px] font-bold">Memory Game</h1>

                    </div>

                    {/* Temporizador */}
                    <div className="flex flex-col justify-start">

                        <p className="text-white text-[25px]"> Timer: </p>

                        <p className="text-white text-[50px] text-center"> {temp}s  </p>

                    </div>

                    {/* Pontuação */}
                    <div className="flex flex-col justify-start ">

                        <p className="text-white text-[20px]"> Score: </p>

                        <p className="text-white text-[50px] text-center"> {points}  </p>

                    </div>

                    {/* Start/Restart */}
                    <div className="flex justify-center items-center">

                        <button className="bg-white px-6 py-1 text-[30px] text-[#1e256c] rounded-[10px]"
                                onClick={() => handleRestart()}
                        >
                                
                            Reset

                        </button>

                    </div>

                    {winner && (

                        <div className="flex justify-center items-center">

                            <h1 className="bg-white px-6 py-1 text-[30px] text-[#1e256c] rounded-[10px]" > Winner! </h1>

                        </div>

                    )}
                    

                </div>

                <div className="w-3/5 h-full bg-[url('/image.png')] bg-cover bg-no-repeat bg-center flex justify-center items-center rounded-r-[20px]">

                    

                        {start ? (

                            <div className="grid grid-cols-4 gap-2 ">
                                {listCards.map((card, index) => (
                                        
                                    <div key={index} >

                                        <Card 

                                            id={index} 
                                            imageFliped={card.imageFliped} 
                                            image={card.image} 
                                            fliped={card.fliped} 
                                            func={handleClick} 
                                            matched={card.matched} 
                                        
                                        />

                                    </div>

                                ))} 
                            </div>
                        )
                        : 
                        (

                            <div className="flex justify-center items-center">

                                <button className="bg-white px-6 py-1 text-[40px] text-[#1e256c] rounded-[10px]"
                                        onClick={() => handleStart()}
                                >

                                    START

                                </button>

                            </div>

                        )}
                            

                    </div>

                </div>

            </div>
      

    );
}
