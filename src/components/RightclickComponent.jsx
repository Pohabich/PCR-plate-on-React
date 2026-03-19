import React from 'react';

function CustomContextMenu({ menuItems, onItemClick, top, left }) {
    const handleItemClick = (action) => {
        onItemClick(action); // Report back to parent component
    };

    const menuStyle = {
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        backgroundColor: 'white',
        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.5)',
        zIndex: 1000,
        padding: '5px',
        cursor: 'default',
    };

    return (
        <>
            <div style={menuStyle}>
                {menuItems.map((item) => (<div key={item} onClick={() => handleItemClick({ item })}>{item}</div>))}
            </div>
        </>
    );
}

export default CustomContextMenu;