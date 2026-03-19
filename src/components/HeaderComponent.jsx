import './Header.css'

function Header({ headerId = " ", onClick = null }) {
    return (
        <>
            <th id={headerId} className='header' onClick={onClick}>{headerId}</th>
        </>
    );
}

export default Header