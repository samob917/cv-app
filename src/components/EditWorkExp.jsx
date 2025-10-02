export default function EditWorkExp({key, title, dur, desc}) {
    return (
        <>
        <h1>Edit your general information:</h1>
        <label htmlFor="title">Title: </label>
        <input type="text" name="title" id="title" placeholder={title}/>
        <label htmlFor="dur">Duration: </label>
        <input type="text" name="dur" id="dur" placeholder={dur} />
        <label htmlFor="desc">Phone: </label>
        <textarea type="text" name="desc" id="desc" placeholder={desc} />
        </>
    )
}