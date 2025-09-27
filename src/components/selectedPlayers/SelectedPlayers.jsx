import React from 'react';
import SelectedCard from '../selectedCard/SelectedCard';

const SelectedPlayers = ({purchasedPlayers,removePlayers}) => {
    return (
       <div className='max-w-[1200px] mx-auto'>
        {
        purchasedPlayers.map(purchaedPlayer=><SelectedCard purchaedPlayer={purchaedPlayer} removePlayers={removePlayers}></SelectedCard>)
       }
       </div>
    )
};

export default SelectedPlayers;