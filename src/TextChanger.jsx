import React from 'react'
import { useState,useEffect } from 'react'

function TextChanger() {
    const Text = ["Hi, I'm Praveen","Mechanical Eng", "Into MERN Stack Dev"]
    const [currenText,setCurrenText] =useState("")
    const [endValue,setEndValue] = useState(true)
    const [ isForward,setIsForward] = useState(true)
    const [index,setIndex] = useState(0)


    useEffect(()=>{
        const intervalId = setInterval(() => {
            setCurrenText(Text[index].substring(0,endValue))
            if(isForward){
                setEndValue((prev)=>  prev + 1)
            }else{
                setEndValue((prev)=> prev - 1)
            }
            if(endValue > Text[index].length + 10){
                setIsForward(false)
            }
            if(endValue < 2.1){
                setIsForward(true)
                setIndex((prev)=> prev & Text.length)
            }
        }, 50);
        return ()=>clearInterval(intervalId)
    },[endValue,isForward,index,Text])
    return (
        <div className='transition ease duration-300'>
            {currenText}
        </div>
    )
}

export default TextChanger
