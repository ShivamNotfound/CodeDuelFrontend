import './CodeEditor.css'
import Editor from "@monaco-editor/react"
import React, {useState, useEffect, useRef} from 'react'

function CodeEditor(props)
{
    const [language, setLanguage] = useState("python");
    const [editorRect, setEditorRect] = useState(null);

    function changeLanguage(event)
    {
        setLanguage(() => event.target.value);
    }
    function updateCode(value)
    {
        props.editorRef.current = value;
    }
    function handleEditorMount(editor)
    {
        setEditorRect(editor.getDomNode().getBoundingClientRect());
    }

    return (
        <div id="code_editor">
        <select id = "language_select" onChange={(e)=>{changeLanguage(e)}}>
            <option value="python">Python</option>
            {/* <option value="java">Java</option>
            <option value='c'>C</option> */}
        </select>
        <Editor 
            language={language}
            theme = "dark"
            defaultValue='#Write your code here'
            height={`${props.height}%`}
            width="100%"
            id = "editor"
            onChange={updateCode}
            option ={{
                automaticLayout: true,
            }}
            onMount={handleEditorMount}
            />
            
        <button id="height_adjust_btn" style={{display: "none"}} ref={props.btnRef}
                onPointerDown={(e)=>e.currentTarget.setPointerCapture(e.pointerId)}
                onPointerMove={(e)=>{
                    if(e.buttons === 1)
                    {
                        const newHeight = (e.clientY - editorRect.top)/editorRect.height * 100;
                        props.setHeight(Math.max(20, Math.min(newHeight, 80)));
                    }
                }}
                >
            ..
        </button>
        {props.failed_result && (
        <div id="if_code_failed" style={{height: `${100 - props.height}%`}}>
            <div id="failed_header">
                Code Failed
            </div>
            <div id="test_case_result">
                {props.failed_result.test_cases_passed} / {props.failed_result.total_test_cases} test cases.
            </div>
            <div id="failed_test_case">
                <div>
                    Input: <span>{props.failed_result.failed_test_case.input}</span>
                </div>
                <div>
                    Output: <span>{props.failed_result.failed_test_case.output}</span>
                </div>
                <div>
                    Expected Output: <span>{props.failed_result.failed_test_case.expected_output}</span>
                </div>
            </div>
        </div>
        )}
        
        </div>
        
    )
}

export default CodeEditor;