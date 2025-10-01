import { useEffect, useState, useRef } from "react";

function App() {
  return <Timers />;
}

const Timers = () => {
  const [deger, setDeger] = useState(0)
  const [click, setClick] = useState(false)
  const [list, setList] = useState([])
  const [son, setSon] = useState()
  const ref = useRef(0)

  useEffect(() => {
    if (click && son != 1) {
      ref.value = setInterval(() => {
        setSon(p => (p - 0.1).toFixed(1))
        setList(p => [...p, son])
      }, 1000);
    }
    return () => clearInterval(ref.value)
  }, [click, son])


  const handle = () => {
    setClick(true)
    setSon(deger)
  }

  return (
    <>
      <div class="main">
        <input type="number" value={deger} onChange={(e) => setDeger(e.target.value)} />
        <button className="text-white bg-blue-700" onClick={handle}>Add Timer</button>
      </div>
      <div class="list">
        {list.map((item, index) => {
          return (<div key={index}>
            {item}
          </div>
          )
        })}
      </div>
    </>
  )
};

export default App;
