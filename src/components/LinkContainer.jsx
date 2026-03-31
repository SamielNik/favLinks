import Table from "./Table"
import Form from "./Form"
import {useState} from 'react'

function LinkContainer() {

    const [favLinks, setFavLinks] = useState([])

    const handleSubmit = (favLink) => {
        setFavLinks((prev) => [...prev, favLink])
    }

    const handleRemove = (index) => {
        setFavLinks((prev) => prev.filter((_, i) => i !== index))
    }

    return(
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: 20,
                boxSizing: 'border-box',
            }}
        >
            <div
                style={{
                    width: 520,
                    height: 520,
                    border: '2px solid #111',
                    borderRadius: 12,
                    boxSizing: 'border-box',
                    padding: 20,
                    background: 'rgba(0,0,0,0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    gap: 14,
                }}
            >
                <div>
                    <h1 style={{ margin: 0, fontSize: 20 }}>My Favorite Links</h1>
                    <p style={{ marginTop: 6, marginBottom: 0 }}>Add a new link with a name and URL to the table.</p>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', borderRadius: 8 }}>
                    <Table linkData={favLinks} removeLink={handleRemove} />
                </div>

                <div>
                    <h1 style={{ margin: '10px 0 10px 0', fontSize: 18 }}>Add New</h1>
                    <Form submitNewLink={handleSubmit} />
                </div>
            </div>
        </div>
    )
}

export default LinkContainer