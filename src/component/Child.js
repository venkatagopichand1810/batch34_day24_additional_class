

function Child({sendData}) {

    function handleClick() {
        sendData("hello daddy how are you")
    }

    return (
        <div>
            <button onClick={handleClick}>Send message to the parent</button>
        </div>
    )

}

export default Child


// {hello daddy how are you }