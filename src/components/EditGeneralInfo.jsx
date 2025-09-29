export default function EditGeneralInfo({name, addy, phone, email}) {
    return (
        <>
        <h1>Edit your general information:</h1>
        <label htmlFor="name">Name: </label>
        <input type="text" name="name" id="name" placeholder={name}/>
        <label htmlFor="address">Address: </label>
        <input type="text" name="address" id="address" placeholder={addy} />
        <label htmlFor="phone">Phone: </label>
        <input type="tel" name="phone" id="phone" placeholder={phone} />
        <label htmlFor="email">Email: </label>
        <input type="email" name="email" id="email" placeholder={email} />
        </>
    )
}