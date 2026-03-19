
//TO DO
// Re-design component
// to be use as follow
// <Header title={header}/>{content.map((c)=><td>{c}</td>)}

function Row({ children }) {
    //console.log(children[0]);
    //console.log(children[1]);
    //console.log(children);//[1].props);//.children);
    return (
        <>
            <tr>
                {children}
            </tr>
        </>
    );
}

export default Row