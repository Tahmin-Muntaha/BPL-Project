import React, { useState } from 'react';
import { toast } from 'react-toastify';

const PlayerCard = ({player,setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers}) => {
    const[isSelected,setIsSelected]=useState(false)
    return (
        <div className="card bg-base-100  shadow-sm p-4">
                            <figure>
                                <img
                                src={player['player-image']}
                                alt={player["player-name"]} className='w-[auto] h-[300px] object-cover'/>
                            </figure>
                        <div className="card-body">
                            <h2 className="card-title">🧑‍🦲 {player["player-name"]}</h2>
                            <div className='flex justify-between items-center border-b-2 border-b-gray-200 p-4'>
                                <p>🏴 {player['player-country']} </p>
                                <button className='btn'>{player["playing-role"]}</button>
                        </div>
                        <div className='flex justify-between items-center'>
                            <h2 className='font-bold'>Rating</h2>
                            <h2>5</h2>
                        </div>
                        <div className='flex justify-between items-center my-3'>
                            <h2 className='font-bold'>{player["batting-style"]}</h2>
                            <h2>{player["bowling-style"]}</h2>
                        </div>
                        <div className='flex justify-between items-center'>
                                <p className='font-bold'>Price: {player[ "price"]} </p>
                                <button  disabled={isSelected} onClick={()=>{
                                    if(availableBalance<player[ "price"].split("USD").join("").split(",").join("")){
                                        toast('Not enough coin')
                                        return
                                    }
                                    if(purchasedPlayers.length>6){
                                        toast('you caanot purachese more than 6 playes')
                                        return
                                    }
                                    setIsSelected(true)
                                    setAvailableBalance(availableBalance-player[ "price"].split("USD").join("").split(",").join(""))
                                    setPurchasedPlayers([...purchasedPlayers,player])
                                }} className='btn'>{isSelected?"Selected" : "Choose Player"}</button>
                        </div>
                        </div>
                        </div>

    );
};

export default PlayerCard;