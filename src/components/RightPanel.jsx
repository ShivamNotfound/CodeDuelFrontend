import CodeEditor from "./CodeEditor";
import "./CodeEditor.css";
import React, {useRef, useState} from 'react'

function RightPanel(props)
{
    const [height, setHeight] = useState(100);
    const btnRef = useRef(null);
    const [failed_result, setFailedResult] = useState(null);

    function evaluateCode(code)
    {
        // Code to the backend for evaluation

        const temp_result = {
            result: "Failed",
            test_cases_passed: 3,
            total_test_cases: 10,
            failed_test_case: {
                input: "1 4 5",
                output: "5",
                expected_output: "1"
            }
        }                         // Success result object from backend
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
                        btnRef = {btnRef}>
            </CodeEditor>
            
        </div>
    )
}

export default RightPanel;