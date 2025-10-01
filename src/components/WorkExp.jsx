import { use, useState } from "react";
export default function WorkExp() {
    const [workExperience, setWorkExp] = useState([{id:0, jobDesc: "Job Title", duration:"2024-Present", desc:"I worked as a ..."}])
    const [finalized, setFinalized] = useState(false)


    function removeExp(e) {
        const removeId = e.target.parentNode.id;
        console.log(removeId)
        let newWorkExp = workExperience
        setWorkExp(newWorkExp.filter((exp) => exp.id != removeId))
    }
    const nextIndex = Math.max(...workExperience.map(exp => exp.id))+1

    function addExp() {
        const title = prompt("Title")
        const dur = prompt("Duration")
        const desc = prompt("Desc")
        const newExp = {
            jobDesc: title,
            duration: dur,
            desc: desc,
            id: nextIndex
        }
        setWorkExp([...workExperience, newExp])
    }

    return (
        <section>
            <h1>Work Exp</h1>
            {workExperience.map((exp) => {
                return (
                    <div key={exp.id} id={exp.id}>
                        <h2>{exp.jobDesc}</h2>
                        <h3>{exp.duration}</h3>
                        <p>{exp.desc}</p>
                        {!finalized && <button>Edit Experience</button>}
                        {!finalized && <button onClick={removeExp}>Remove Experience</button>}
                    </div>
                )
            })}
            {!finalized && <button onClick={addExp}>Add Experience</button>}
            <button onClick={() => setFinalized(!finalized)}>{finalized ? "Unfinalize" : "Finalize Work Experience"}</button>
        </section>
    )
}