function TableHeader() {
    return(
        <thead>
            <tr>
                <th>Name</th>
                <th>URL</th>
                <th>Remove</th>
            </tr>
        </thead>
    )
}

const TableBody = ({ linkData, removeLink }) => {
    const rows = (linkData ?? []).map((row, index) => {
        return(
            <tr key={index}>
                <td>{row.name}</td>
                <td
                    style={{
                        maxWidth: 220,
                        wordBreak: 'break-all',
                        overflowWrap: 'anywhere',
                    }}
                >
                    <a
                        href={row.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ display: 'inline-block', width: '100%' }}
                    >
                        {row.url}
                    </a>
                </td>
                <td style={{ whiteSpace: 'nowrap', width: 80, textAlign: 'center' }}>
                    <button type="button" onClick={() => removeLink(index)}>
                        Delete
                    </button>
                </td>
            </tr>
        )
    })

    return <tbody>{rows}</tbody>
}

function Table({ linkData, removeLink }) {
    return(
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <TableHeader />
            <TableBody linkData={linkData} removeLink={removeLink} />
        </table>
    )
}

export default Table