import ListTestCases from "./ListTestCases";
import './CodeEditor.css'
import React, {useRef, useState, useEffect} from 'react' 
function ProblemDescription(props)
{

    // Getting the problem description by calling the API directly from here or through the props.
    const problem = {
        title: "Problem Title",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia accusantium accusamus laudantium. Nobis soluta, illo laboriosam corrupti et recusandae temporibus illum maxime deleniti, ea quis, veritatis eligendi odit nihil vero.",
        test_cases: [
            {
                input: "[1, 2, 3]",
                output: "6"
            },
            {
                input: "[4, 5, 6]",
                output: "15"
            }
        ]
    }

    return(
        <div id="left_wrapper" style={{ flex: `0 0 ${props.left_width}%` }}>
            <div id = "PD_container">
                <h1>{problem.title}</h1>
                <h2>Problem Description</h2>
                <p id="problem_text">{problem.description}</p>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet praesentium laudantium saepe accusantium commodi fugiat quo optio et. Magnam quis sint praesentium quisquam et deserunt impedit veritatis sed odit explicabo.</p>
                <ListTestCases testCases={problem.test_cases}></ListTestCases>
            </div>
            <button id="size_adjust_btn"
             onPointerDown={(event)=>event.currentTarget.setPointerCapture(event.pointerId)}
             onPointerMove={(event)=>{
                if(event.buttons === 1)
                {
                    props.resizeWindow(event);
                }
             }}>
                ::
            </button>
        </div>
    )
}

export default ProblemDescription;