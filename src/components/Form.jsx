import { useState } from 'react'

function Form(props) {

    const [name, setName] = useState("")
    const [url, setUrl] = useState("")

    const handleNameChange = (event) => {
        setName(event.target.value)
    }

    const handleURLChange = (event) => {
        setUrl(event.target.value)
    }


    return(
         <form
            onSubmit={(event) => {
                event.preventDefault()
                props.submitNewLink({ name, url })
                setName("")
                setUrl("")
            }}
            style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                alignItems: 'stretch',
            }}
         >
            <label htmlFor="linkName">Link Name:</label>
            <input
                type="text"
                id="linkName"
                name="linkName"
                value={name}
                onChange={handleNameChange}
            />

            <label htmlFor="linkURL">Link URL:</label>
            <input
                type="text"
                id="linkURL"
                name="linkURL"
                value={url}
                onChange={handleURLChange}
            />

            <input type="submit" value="Submit" />
         </form>
    )
}

export default Form