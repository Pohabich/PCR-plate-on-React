import React from 'react'
import Statuses from '../data/Statuses'
import './Well.css' //TO DO: Use "import styles from './Well.module.css'" to isolate css of the component and "composes:..." to combine classes

function getClass(status) {
    let style = "well well-";//"well well-PC";//"well well-NA";//

    switch (status) {
        case Statuses.Sample:
            style += "Sample";
            break;
        case Statuses.PC:
            style += "PC";
            break;
        case Statuses.NC:
            style += "NC";
            break;
        case Statuses.Empty:
            style += "Empty";
            break;
        default:
            style += "NA";
    }

    return style;
}

function Well({ address, status, onClick = null, onContextMenu = null }) {
    return (
        <>
            <div id={address} className={getClass(status)} onClick={onClick} onContextMenu={onContextMenu}></div>
        </>
    );
}

export default Well