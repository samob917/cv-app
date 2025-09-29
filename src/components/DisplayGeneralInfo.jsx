export default function EisplayGeneralInfo({name, addy, phone, email}) {
    return (
        <>
        <h1>{name}</h1>
            <div>
                <h2>{addy}</h2>
                <h3>{phone}</h3>
                <h3>{email}</h3>
            </div>
        </>  
    )
}