import React from "react";
import './App.css';
import Statuses from './data/Statuses';
import Legend from "./components/LegendComponent";
import PcrPlate from "./components/PcrPlateComponent";
import workList from "./data/Worklist";


function App() {
    return (
        <>
            <div style={{ display: 'inline-block', padding: '20px', verticalAlign: 'top' }}>
                <Legend key='legend' statuses={Statuses} />
            </div>
            <div style={{ display: 'inline-block' }}>
                <PcrPlate key='plate' wellSource={workList} statuses={Statuses} />
            </div>
        </>
    );
}

export default App;