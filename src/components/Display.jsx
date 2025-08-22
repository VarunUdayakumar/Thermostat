function Display(props){
    return props.displayUnit === "C" ? `${props.celsius}°C` : `${props.farenheit}°F`
}

export default Display