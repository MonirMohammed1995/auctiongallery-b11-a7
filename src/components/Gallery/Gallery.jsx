import React, { useEffect, useState } from 'react';
import { GoHeart } from "react-icons/go";

const Gallery = () => {

    const [gallery,setGallery]=useState([])
    
    useEffect(()=>{
        fetch("auctions.json")
        .then(res=>res.json())
        .then(data=>setGallery(data))
    },[])

    console.log(gallery)

    return (
        <div>
            <div className='text-gray-700 bg-base-300 p-25'>
        <h1 className='text-3xl font-semibold mb-4'>Active Auctions</h1>
        <p className='text-xl mb-4'>Discover and bid on extraordinary items</p>
        <div className='flex gap-5'>
          <div className='w-2/3 rounded-4xl'>
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
  <table className="table">
    {/* head */}
    <thead className='text-lg'>
      <tr>
        <th>Items</th>
        <th>Current Bid</th>
        <th>Time Left</th>
        <th>Bid Now</th>
      </tr>
    </thead>
    <tbody>
      {gallery.map((item) => (
      <tr key={item.id}>
        <td className="flex items-center gap-4">
          <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
          <div>
            <div className="font-bold">{item.title}</div>
            <div className="text-sm opacity-50">{item.description}</div>
          </div>
        </td>
        <td className="font-semibold">${item.currentBidPrice.toFixed(2)}</td>
        <td>{item.timeLeft}</td>
        <td className='text-center'>
          <button><GoHeart /></button>
        </td>
      </tr>
    ))}
    </tbody>
  </table>
</div>
          </div>
          <div className='w-1/3 rounded-box border border-base-content/5 bg-base-100 '>
          <table className='table'>
            <thead>
              <tr>
                <th colSpan="2" className='text-lg text-center'>Favorite Items</th>
              </tr>
            </thead>


            <tbody>
              <tr>
                <td colSpan="2" className='text-center'><span className='text-xl font-bold'>No favorites yet</span> <br/> <span className='text-lg font-semibold'>Click the heart icon on any item to add it to your favorites</span></td>
              </tr>
              <tr className='text-lg'>
                <th>Total Bids Amount: </th>
                <th>0000000</th>
              </tr>
            </tbody>
          </table>
          </div>
        </div>
    </div>
        </div>
    );
};

export default Gallery;