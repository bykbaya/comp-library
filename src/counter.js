export default function counter(){

    const [num, setNum] = useState(0)

    checkNum = () => {
        if(num < 0){
            return 0
        }
    }

    return(
        <diV>
            <p>Number: {checkNum(num)}</p>
            <button onClick={() => setNum(num + 1 )}>+</button>
            <button onClick={() => setNum(checkNum(num - 1 ))}>-</button>
        </diV>
    )
}