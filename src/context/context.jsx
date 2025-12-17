import { createContext, useState } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState('')
    const [recentPrompt, setRecentPrompt] = useState('')
    const [prevPrompt, setPrevPrompt] = useState([])
    const [showResult, setShowResult] = useState(false)
    const [loading, setLoading] = useState(false)
    const [resultData, setResultData] = useState('')

    const delayPara = (index,nextWord) => {
        setTimeout(function(){
            setResultData(prev => prev+nextWord)
        },75*index)
    }

    const newChat = () => {
        setLoading(false)
        setShowResult(false)
    }

    const onSent = async (prompt) => {
        setResultData("")
        setLoading(true)
        setShowResult(true)
        
        let response;
        
        try {
            // 1. Handle prompt vs input logic
            if (prompt !== undefined) {
                response = await runChat(prompt);
                setRecentPrompt(prompt)
            } else {
                setPrevPrompt(prev => [...prev, input])
                setRecentPrompt(input)
                response = await runChat(input)
            }
        } catch (error) {
            console.error("API Error:", error);
            // If the API fails, response remains undefined
        }

        // 2. CRITICAL FIX: Check if response is valid before splitting
        if (!response || typeof response !== 'string') {
             setResultData("Server is overloaded (Error 503). Please try again shortly.");
             setLoading(false);
             setInput('');
             return; // Stop execution here to prevent the crash
        }

        // 3. Format the response (only runs if response is valid)
        let responseArray = response.split('**');
        let newResponse = '';
        for (let i = 0; i < responseArray.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newResponse += responseArray[i];
            } else {
                newResponse += '<b>' + responseArray[i] + '</b>';
            }
        }
        
        let newResponse2 = newResponse.split('*').join('</br>');
        let newResponseArray = newResponse2.split(" ");
        for (let i = 0; i < newResponseArray.length; i++) {
            const nextWord = newResponseArray[i];
            delayPara(i, nextWord + " ");
        }
        
        setLoading(false)
        setInput('')
    }


    const contextValue = {
        onSent,
        input,
        setInput,   
        recentPrompt,
        setRecentPrompt,
        prevPrompt,
        setPrevPrompt,
        showResult,
        setShowResult,
        loading,
        setLoading,
        resultData,
        setResultData,
        newChat
    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;