import './ListTestCases.css'

function ListTestCases(props)
{
    const test_cases = props.testCases

    const case_items = test_cases.map((item, index)=>(
        <div key={index} className = "test_case">
            <div className="test_case_no">
                Example {index+1}
            </div>
            <div className = "inputs">
                Input : <span>{item.input}</span>
            </div>
            <div className = "outputs">
                Output : <span>{item.output}</span>
            </div>
        </div>
    ))

    return (
        <div id = "test_case_list">
            {case_items}
        </div>
        
    )
}

export default ListTestCases;