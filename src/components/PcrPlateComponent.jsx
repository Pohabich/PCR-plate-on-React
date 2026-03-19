import React, { useState, useEffect } from 'react';
import { ROW_COUNT, COLUMN_COUNT } from '../data/Parameters';
import Row from './RowComponent';
import Header from './HeaderComponent';
import Well from './WellComponent';
import CustomContextMenu from './RightclickComponent';


function PcrPlate({ wellSource, statuses /*, onSaveWells,onCancelWells, isResultsMode=false*/ }) {
    const [wellsList, setWellsList] = useState(wellSource);
    const [rowClicksStatus, setRowClicksStatus] = useState(initializeRowClicks);
    const [columnClicksStatus, setColumnClicksStatus] = useState(initializeColumnClicks);
    const [lastRightClickedWell, setLastRightClickedWell] = useState(''); // ContextMenu open for well
    const [contextMenuOpen, setContextMenuOpen] = useState(false); // Context menu opened flag
    const [point, setPoint] = useState({
        x: 0,
        y: 0,
    }); // Point to show context-menu
    const [menuItems, setmenuItems] = useState([]);

    // Contextmenu handlers //
    useEffect(() => {
        const handleClick = () => setContextMenuOpen(false);

        window.addEventListener("click", handleClick);        // REPLACE 'window' with 'document'?

        return () => {// Next to prevent leek of memory
            window.removeEventListener("click", handleClick); // REPLACE 'window' with 'document'?
        };
    }, []);
    function handleWellContextMenu(e) {
        //e.preventDefault();

        setPoint({
            x: e.pageX,
            y: e.pageY,
        });

        //// Detect rightclicked well & obtain data
        //const element = e.target;// document.elementFromPoint(e.pageX, e.pageY);
        // NOTE: We unable to use point because 'setPoint' takes effect on next re-render!!!
        const well = getWellClicked(e, wellsList);
        // Exam and reject on "prohibited" statuses
        if (well.status == statuses.NA)
            return;
        // Update menuItems list
        setmenuItems(statuses.toList().filter(s => s !== well.status && s !== statuses.NA));
        // ...and other settings
        setLastRightClickedWell(well.address);//(element.id);
        setContextMenuOpen(true);
    }
    function handleWellContextItemClick(action) {
        setContextMenuOpen(false);

        // Update 'lastRightClickedWell' well with 'action' using 'setWellsList'
        // For details, see https://react.dev/reference/react/useState#updating-objects-and-arrays-in-state
        updateWellListByWellAddress(lastRightClickedWell, setWellsList, wellsList, action.item);
    }
    // Columns&rows header handlers //
    function handleHeaderClick(e) {
        const id = getTargetId(e);
        const columnClicked = Number.isInteger(parseInt(id));

        // Column header //
        if (columnClicked) {
            const columnClickStatus = columnClicksStatus.find(col => col.id == id).status;
            const wellNextStatus = getWellNextStatusByClick(columnClickStatus, statuses);

            updateWellListByHeaderId(id, columnClicked, setWellsList, wellsList, wellNextStatus, statuses);
            updateHeaderClickStatus(setColumnClicksStatus, columnClicksStatus, id, !columnClickStatus);
            return;
        }

        // Row header //
        const rowClickStatus = rowClicksStatus.find(row => row.id == id).status;
        const wellNextStatus = getWellNextStatusByClick(rowClickStatus, statuses);

        updateWellListByHeaderId(id, columnClicked, setWellsList, wellsList, wellNextStatus, statuses);
        updateHeaderClickStatus(setRowClicksStatus, rowClicksStatus, id, !rowClickStatus);
    }

    // Well handlers //
    function handleWellClick(e) {
        // To avoid side effect
        // we only close context menu (if opend)
        if (contextMenuOpen) {
            setContextMenuOpen(false);
            return;
        }

        // Obtain well clicked
        const well = getWellClicked(e, wellsList);

        // Exam and reject on "prohibited" statuses
        if (examProhibitedStatuses(well.status, statuses))
            return;

        // Determine status
        const nextStatus = getWellNextStatusByClick(well.status == statuses.Sample, statuses);

        // Update
        updateWellListByWellAddress(well.address, setWellsList, wellsList, nextStatus);
    }
    //////////////////////////////

    return (
        <table className="App" onContextMenu={(e) => { e.preventDefault(); }}>
            {/*Table header*/}
            <Row key='tableHeader'>
                <Header key='tableHeaderRow' />
                {composeTableHeadersContent(handleHeaderClick)}
            </Row>

            {/*Table content*/}
            {
                createRange(ROW_COUNT).map((rowId) => (<Row key={rowId}>
                    <Header key={`HeaderRow${rowId}`} headerId={getRowNameById(rowId)} onClick={(e) => handleHeaderClick(e)} />
                    {composeRowContent(wellsList.filter((well) => well.address.startsWith(getRowNameById(rowId))), handleWellClick, handleWellContextMenu)}
                </Row>))
            }

            {contextMenuOpen && (<CustomContextMenu top={point.y} left={point.x} menuItems={menuItems} onItemClick={handleWellContextItemClick} />)}
        </table>
    );
}

export default PcrPlate;

function initializeRowClicks() {
    const clicks = createRange(ROW_COUNT);

    return clicks.map((id) => ({
        id: getRowNameById(id),
        status: false
    }));
}
function initializeColumnClicks() {
    const clicks = createRange(COLUMN_COUNT, false);

    return clicks.map((id) => ({
        id,
        status: false
    }));
}

function composeTableHeadersContent(onHeaderClick) {
    const headers = createRange(COLUMN_COUNT, false);

    return (
        <>
            {
                headers.map((header) => (<Header key={header} headerId={header} onClick={(e) => { onHeaderClick(e); }} />))
            }
        </>
    );
}
function composeRowContent(contentSource, onWellClick, onWellContextMenu) {
    return (
        <>
            {
                contentSource.map((well) => (<td key={`td_${well.address}`}><Well key={well.address}
                    address={well.address}
                    status={well.status}
                    onClick={(e) => onWellClick(e)}
                    onContextMenu={(e) => onWellContextMenu(e)} /></td>))
            }
        </>
    );
}

function updateWellListByWellAddress(wellAddress, setWellsList, wellsList, nextStatus) {
    setWellsList(wellsList.map(well => {
        if (well.address === wellAddress) {
            return {
                ...well,
                status: nextStatus
            };
        } else {
            return well;
        }
    }));
}
function updateWellListByHeaderId(headerId, isColumn, setWellsList, wellsList, wellNextStatus, statuses) {
    setWellsList(wellsList.map(well => {
        if (examWellToUpdateByHeader(well, headerId, isColumn, statuses)) {
            return {
                ...well,
                status: wellNextStatus
            };
        } else {
            return well;
        }
    }));
}
function examWellToUpdateByHeader(well, headerId, isColumn, statuses) {
    let passed = isColumn ? well.address.slice(1) == headerId : well.address.startsWith(headerId);

    if (!passed)
        return;

    return !examProhibitedStatuses(well.status, statuses);
}
function updateHeaderClickStatus(setHeaderClickStatus, statusList, headerId, nextStatus) {
    setHeaderClickStatus(statusList.map(header => {
        if (header.id == headerId) {
            return {
                ...header,
                status: nextStatus
            };
        } else {
            return header;
        }
    }));
}

function getWellClicked(e, wellsList) {
    const wellId = getTargetId(e);
    const well = wellsList.find(w => w.address == wellId);

    return well;
}
function getWellNextStatusByClick(isClicked, statuses) {
    return isClicked ? statuses.Empty : statuses.Sample;
}
function examProhibitedStatuses(wellStatus, statuses) {
    return (wellStatus !== statuses.Sample) && (wellStatus !== statuses.Empty);
}

function getTargetId(e) {
    return e.target.id;
}
function getRowNameById(rowId) {
    return String.fromCharCode(rowId + 65);
}

function createRange(count, isZeroBased = true) {
    const range = Array.from({ length: count }, (_value, index) => index);

    if (!isZeroBased) {
        range.push(count);
        range.shift();
    }

    return range;
}
