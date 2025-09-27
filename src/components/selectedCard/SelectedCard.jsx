import React from 'react';

const SelectedCard = ({purchaedPlayer,removePlayers}) => {
    const handleRemove=()=>{
        removePlayers(purchaedPlayer)
    }
    return (
         <div className="max-w-[1220px] mx-auto w-[full] flex justify-between items-center p-3 my-6 border-2 border-gray-300">
            <div className='flex items-center gap-2'>
                <img className='h-[50px] w-[50px] rounded-xl'src={purchaedPlayer["player-image"]}></img>

                <div>
                    <p>{purchaedPlayer["player-name"]}</p>
                    <p className='text-xs'>{purchaedPlayer["playing-role"]}</p>
                </div>
            </div>
            <div onClick={handleRemove}>❌</div>
        </div>
    );
};

export default SelectedCard;