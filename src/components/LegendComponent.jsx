import React from "react";
import Row from './RowComponent';
import Well from './WellComponent';


function Legend(statuses) {
    return (
        <table onContextMenu={(e) => { e.preventDefault(); }}>
            {
                statuses.statuses.map((status) => (
                    <Row key='legendContent'>
                        <td><Well key={status} address='' status={status} /></td>
                        <td>{status}                                        </td>
                    </Row>))
            }
        </table>);
}

export default Legend;