import "../styles/form.css"
export default function EditEducation({key, college, dur, degs}) {
    return (
        <div className="education-form">
        <h1>Edit your education experience:</h1>
        <label htmlFor="college">College: </label>
        <input type="text" name="college" id="college" placeholder={college}/>
        <label htmlFor="dur">Duration: </label>
        <input type="text" name="dur" id="dur" placeholder={dur} />
        <label htmlFor="degs">Degrees: </label>
        <textarea type="text" name="degs" id="degs" placeholder={degs} />
        </div>
    )
}