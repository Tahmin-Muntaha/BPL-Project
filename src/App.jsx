
import { Suspense, useState } from 'react'
import './App.css'
import logo from './assets/logo.png'
import AvailablePlayers from './components/availablePlayers/AvailablePlayers'
import SelectedPlayers from './components/selectedPlayers/SelectedPlayers'
import { ToastContainer } from 'react-toastify';
        
const fetchPlayers=async()=>{
  const res= await fetch('/players.json')
  return (await res).json()
}
const allPlayers=fetchPlayers()
function App() {
  const [toggle,setToggle]=useState(true)
  const [availableBalance,setAvailableBalance]=useState(600000)
  const [purchasedPlayers,setPurchasedPlayers]=useState([])
  const removePlayers=(p)=>{
    const filteredData=purchasedPlayers.filter((ply)=>ply.id!=p.id)
    setPurchasedPlayers(filteredData)
    setAvailableBalance(availableBalance+parseInt(p[ "price"].split("USD").join("").split(",").join("")))
  }
 
  return (
    <>
     <div className="navbar max-w-[1220px] mx-auto">
  <div className="flex-1">
    <a className="text-xl"><img src={logo} className='w-[60px] h-[60px]'></img></a>
  </div>
  <div className="flex-none">
    <span>{availableBalance}</span>
    <span> Coin🪙</span>
  </div>
    </div>
    <div className='max-w-[1220px] mx-auto  my-5 flex justify-between items-center'>
      <h2 className='font-bold text-2xl'>{toggle?"Available Players":`Selected Players(${purchasedPlayers.length}/6)`}</h2>
      <div className='flex gap-2'>
        <button onClick={()=>setToggle(true)} className={`btn p-2  ${toggle? "bg-amber-400" : ""}`}>Available</button>
        <button onClick={()=>setToggle(false)} className={`btn p-2  ${toggle===false? "bg-amber-400" : ""}`}>Selected <span>({purchasedPlayers.length})</span></button>
      </div>
      
    </div>
    {
      toggle===true?<Suspense fallback={<span className="loading loading-ring loading-xl max-w-[1220px] mx-auto"></span>}>
      <AvailablePlayers allPlayers={allPlayers} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></AvailablePlayers>
    </Suspense>:
      
      <SelectedPlayers purchasedPlayers={purchasedPlayers} removePlayers={removePlayers}></SelectedPlayers>
    }
    
    <ToastContainer></ToastContainer>
    </>
  )
}

export default App
