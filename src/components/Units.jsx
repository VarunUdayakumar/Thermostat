function Units(props){
    return(
        <button onClick={props.onClick}>
            {props.displayUnit === 'C' ? "°F" : "°C"}
        </button>
    );
}

export default Units