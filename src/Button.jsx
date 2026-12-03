function Button({text = 'Click Me',color = 'blue',fontSize = 16}){
    const buttonStyle = {
        color: props.color,
        fontSize: props.fontSize + 'px'
    }
    return (
        <button style = {buttonStyle}>{text}</button>
    )
};
export default function App(){
    const handleButtonClick = () => {
        window.location.href = "https://www.google.com";
    }
    return (
        <div>
            <Button  handleClick ={handleButtonClick}/>
            <Button text = 'Do not click me!' color = 'red' fontSize = {20}/>
            <Button  fontSize = {22}/>
        </div>
    )
}