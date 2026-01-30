import React from 'react'
import Counter from './components/Counter'
import { useSelector } from 'react-redux'

const App = () => {
  // const [count , setCount] = useState(0)

  // const plusHandler = () => {
  //   setCount(prev => prev +1)
  // }
  //  const minusHandler = () => {
  //   setCount(prev => prev -1)
  // }
  //  const resteHandler = () => {
  //   setCount(0)
  // }
const  count = useSelector(state=> state.count.count)
console.log(count);




  return (
    <div>
      <h1>Count: {count} </h1>
      <Counter/>
    </div>
  )
}

export default App