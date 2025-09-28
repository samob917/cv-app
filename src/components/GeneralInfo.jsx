function GeneralInfo() {
    

    return (
        <section>
            <h1>General Info Section</h1>
            <form action="submit">
                <label htmlFor="name">Your Name: </label>
                <input type="text" id="name" name="general" placeholder="Your Full Name"/>
                <label htmlFor="phone">Phone Number: </label>
                <input type="tel" name="general" id="phone" />
                <label htmlFor="email">Email: </label>
                <input type="email" name="general" id="email" />
                <button>Submit</button>
            </form>
        </section>
    )
}

export default GeneralInfo