import React, { use } from 'react';
import PlayerCard from '../playerCard/PlayerCard';

const AvailablePlayers = ({allPlayers,setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers}) => {
    const players =use(allPlayers)
    return (
        <div className="max-w-[1220px] mx-auto w-[full] md:w-[auto] md:grid grid-cols-3 gap-4 ">
            {
                players.map(player=>
                        <PlayerCard key={player.id} player={player} setAvailableBalance={setAvailableBalance} availableBalance={availableBalance}
                        purchasedPlayers={purchasedPlayers}
                        setPurchasedPlayers={setPurchasedPlayers}
                        ></PlayerCard>
                


                )
            }
            
        </div>
        
    );
};

export default AvailablePlayers;