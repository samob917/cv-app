import { use, useState } from "react";
import EditWorkExp from "./EditWorkExp";

export default function WorkExp() {
    const [workExperience, setWorkExp] = useState([{id:0, jobDesc: "Job Title", duration:"2024-Present", desc:"I worked as a ...", editMode:false}])
    const [finalized, setFinalized] = useState(false)
    console.log(workExperience)


    function editExp(e) {
        console.log(e.target.parentNode.id)
        let updatedExp = workExperience.filter((exp) => exp.id == e.target.parentNode.id)[0]
        console.log(updatedExp)
        if (updatedExp.editMode) {
            let newTitle = document.getElementById("title")
            let newDur = document.getElementById("dur")
            let newDesc = document.getElementById("desc")
            const updatedInfo = {
                id: updatedExp.id,
                jobDesc: newTitle.value ? newTitle.value : newTitle.placeholder,
                duration: newDur.value ? newDur.value : newDur.placeholder,
                desc: newDesc.value ? newDesc.value : newDesc.placeholder,
                editMode: false
            }
            let newWorkExp = workExperience.filter((exp) => exp.id != e.target.parentNode.id)
            newWorkExp.push(updatedInfo)
            setWorkExp(newWorkExp)
        } else {
            updatedExp.editMode = true
            let newWorkExp = workExperience.filter((exp) => exp.id != e.target.parentNode.id)
            newWorkExp.push(updatedExp)
            setWorkExp(newWorkExp)
        } 
    }
    

    function removeExp(e) {
        const removeId = e.target.parentNode.id;
        console.log(removeId)
        let newWorkExp = workExperience
        setWorkExp(newWorkExp.filter((exp) => exp.id != removeId))
    }


    function addExp() {
        const title = prompt("Title")
        const dur = prompt("Duration")
        const desc = prompt("Desc")
        const newExp = {
            jobDesc: title,
            duration: dur,
            desc: desc,
            id: crypto.randomUUID(),
            editMode: false
        }
        setWorkExp([...workExperience, newExp])
    }

    return (
        <section>
            <h1>Work Exp</h1>
            {workExperience.map((exp) => {
                return (
                    exp.editMode ? (
                    <div key={exp.id} id={exp.id}>
                        <EditWorkExp title={exp.jobDesc} dur={exp.duration} desc={exp.desc}/> 
                        {!finalized && <button onClick={editExp}>{exp.editMode ? "Finish Edits" : "Edit Experience"}</button>}
                        {!finalized && <button onClick={removeExp}>Remove Experience</button>}
                    </div>
                    ) : (
                    <div key={exp.id} id={exp.id}>
                        <h2>{exp.jobDesc}</h2>
                        <h3>{exp.duration}</h3>
                        <p>{exp.desc}</p>
                        {!finalized && <button onClick={editExp}>{exp.editMode ? "Finish Edits" : "Edit Experience"}</button>}
                        {!finalized && <button onClick={removeExp}>Remove Experience</button>}
                    </div>
                    )
                )
            })}
            {!finalized && <button onClick={addExp}>Add Experience</button>}
            <button onClick={() => setFinalized(!finalized)}>{finalized ? "Unfinalize" : "Finalize Work Experience"}</button>
        </section>
    )
}