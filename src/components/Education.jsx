import { use, useState } from "react";
import EditEducation from "./EditEducation";

export default function Education({locked}) {
    const [education, setEducation] = useState([{id:0, college: "State University", duration:"2020-2024", degrees:"Applied Math", editMode:false}])
    const [finalized, setFinalized] = useState(false)


    function editEdu(e) {
        console.log(e.target.parentNode.id)
        let updatedEdu = education.filter((edu) => edu.id == e.target.parentNode.id)[0]
        console.log(updatedEdu)
        if (updatedEdu.editMode) {
            let newCol = document.getElementById("college")
            let newDur = document.getElementById("dur")
            let newDeg = document.getElementById("degs")
            const updatedInfo = {
                id: updatedEdu.id,
                college: newCol.value ? newCol.value : newCol.placeholder,
                duration: newDur.value ? newDur.value : newDur.placeholder,
                degreees: newDeg.value ? newDeg.value : newDeg.placeholder,
                editMode: false
            }
            let newEdu = education.filter((edu) => edu.id != e.target.parentNode.id)
            newEdu.push(updatedInfo)
            setEducation(newEdu)
        } else {
            updatedEdu.editMode = true
            let newEdu = education.filter((edu) => edu.id != e.target.parentNode.id)
            newEdu.push(updatedEdu)
            setEducation(newEdu)
        } 
    }
    
    function removeEdu(e) {
        const removeId = e.target.parentNode.id;
        console.log(removeId)
        let newEdu = education
        setEducation(newEdu.filter((edu) => edu.id != removeId))
    }


    function addEdu() {
        const college = prompt("College")
        const dur = prompt("Duration")
        const degs = prompt("Degrees")
        const newEdu = {
            college: college,
            duration: dur,
            degrees: degs,
            id: crypto.randomUUID(),
            editMode: false
        }
        setEducation([...education, newEdu])
    }

    return (
        <section>
            <h1>Education</h1>
            {education.map((edu) => {
                return (
                    edu.editMode ? (
                    <div key={edu.id} id={edu.id}>
                        <EditEducation college={edu.college} dur={edu.duration} degs={edu.degrees}/> 
                        {!finalized && <button onClick={editEdu}>{edu.editMode ? "Finish Edits" : "Edit Experience"}</button>}
                        {!finalized && <button onClick={removeEdu}>Remove Experience</button>}
                    </div>
                    ) : (
                    <div key={edu.id} id={edu.id}>
                        <h2>{edu.college}</h2>
                        <h3>{edu.duration}</h3>
                        <p>{edu.degrees}</p>
                        {!finalized && <button onClick={editEdu}>{edu.editMode ? "Finish Edits" : "Edit Experience"}</button>}
                        {!finalized && <button onClick={removeEdu}>Remove Experience</button>}
                    </div>
                    )
                )
            })}
            {!finalized && <button onClick={addEdu}>Add Experience</button>}
            {!locked && <button onClick={() => setFinalized(!finalized)}>{finalized ? "Unfinalize" : "Finalize Work Experience"}</button>}
        </section>
    )
}