import { useState } from "react"
import DisplayGeneralInfo from "./DisplayGeneralInfo"
import EditGeneralInfo from "./EditGeneralInfo"

function GeneralInfo() {
    const [generalInfo, setGeneralInfo] = useState({
        name: "John Doe",
        addy: "1234 Road Ave. City, St 123456",
        phone: "3021234567",
        email: "johndoe@email.com"
    })
    const [edit, setEdit] = useState(false)

    const clickEdit = function (e) {
        if (edit) {
            let newNameInput = document.getElementById("name")
            let newAddyInput = document.getElementById("address")
            let newPhoneInput = document.getElementById("phone")
            let newEmailInput = document.getElementById("email")
            setEdit(false)
            const updatedInfo = {
                name: newNameInput.value ? newNameInput.value : newNameInput.placeholder,
                addy: newAddyInput.value ? newAddyInput.value : newAddyInput.placeholder,
                phone: newPhoneInput.value ? newPhoneInput.value : newPhoneInput.placeholder,
                email: newEmailInput.value ? newEmailInput.value : newEmailInput.placeholder,
            }
            setGeneralInfo(updatedInfo)
        } else {
            setEdit(true)
        }
        
        
    }

    return (
        <section>
            {edit ? <EditGeneralInfo 
            name={generalInfo.name}
            addy={generalInfo.addy}
            phone={generalInfo.phone}
            email={generalInfo.email}
            /> : <DisplayGeneralInfo
            name={generalInfo.name}
            addy={generalInfo.addy}
            phone={generalInfo.phone}
            email={generalInfo.email}
            /> 
            }
            <button onClick={clickEdit}>{edit ? "Confirm Edits" : "Make Edits"}</button>
        </section>
    )
}

export default GeneralInfo