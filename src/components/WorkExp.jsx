export default function WorkExp() {
    const workExperience = [{id:0, jobDesc: "Job Title", duration:"2024-Present", desc:"I worked as a ..."}]


    return (
        <section>
            <h1>Work Exp</h1>
            {workExperience.map((exp) => {
                return (
                    <div key={exp.id}>
                        <h2>{exp.jobDesc}</h2>
                        <h3>{exp.duration}</h3>
                        <p>{exp.desc}</p>
                    </div>
                )
            })}
        </section>
    )
}