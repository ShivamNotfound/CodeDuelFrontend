import CodeEditor from "./CodeEditor";
import "./CodeEditor.css";
import React, {useRef, useState} from 'react'

function RightPanel(props)
{
    const [height, setHeight] = useState(100);
    const btnRef = useRef(null);
    const [failed_result, setFailedResult] = useState(null);
    const [language, setLanguage] = useState("python");
    let temp_result = null;

    async function evaluateCode(code)
    {
        // Code to the backend for evaluation
        const response = await fetch("http://127.0.0.1:8000/editor/evaluate/",{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                code: code,
                language: language
            })
        })
        .then(response => response.json())

        temp_result = response;

        if(temp_result.result === "Failed")
        {
            btnRef.current.style.display = "block";
            setFailedResult(temp_result);
            setHeight(60);
        }
        else
        {
            props.scoreCard.current.style.display = "block";
        }
    }

    function getCode()
    {
        evaluateCode(editorRef.current);
    }

    const editorRef = useRef("");
    


    return (
        <div id="right_panel_container">
            <div id="code_editor_header">
                <h2>
                Code Editor
                </h2>
                <button id="kill_button" onClick = {getCode}>
                    Kill
                </button>
            </div>
            <CodeEditor editorRef = {editorRef} 
                        failed_result = {failed_result}
                        height = {height} 
                        setHeight = {setHeight} 
                        btnRef = {btnRef}
                        language = {language}
                        setLanguage = {setLanguage}>
            </CodeEditor>
            
        </div>
    )
}

export default RightPanel;