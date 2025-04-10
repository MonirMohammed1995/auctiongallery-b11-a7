import React, { useEffect, useState } from 'react';
import { GoHeart } from "react-icons/go";
import { FaHeart } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [likedItems, setLikedItems] = useState({});

  useEffect(() => {
    fetch("auctions.json")
      .then(res => res.json())
      .then(data => setGallery(data))
      .catch(err => console.error("Failed to fetch auction data:", err));
  }, []);

  const handleLike = (id) => {
    if (!likedItems[id]) {
      setLikedItems(prev => ({ ...prev, [id]: true }));
      toast.success("Added to favorites!");
    }
  };

  const handleRemove = (id) => {
    const updated = { ...likedItems };
    delete updated[id];
    setLikedItems(updated);
    toast.info("Removed from favorites");
  };

  const totalBidAmount = Object.keys(likedItems).reduce((total, id) => {
    const item = gallery.find(g => g.id === id);
    return total + Number(item?.currentBidPrice || 0);
  }, 0);

  const showFavorites = Object.keys(likedItems).length > 0;

  return (
    <div className='text-gray-700 bg-base-300 p-10 min-h-screen'>
      <h1 className='text-3xl font-semibold mb-2'>Active Auctions</h1>
      <p className='text-xl mb-6'>Discover and bid on extraordinary items</p>

      <div className='flex gap-5'>
        {/* Left: Auction Table */}
        <div className='w-2/3 rounded-4xl'>
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
            <table className="table">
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
                    <td className="flex items-center gap-4 py-3">
                      <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                      <div className="font-bold">{item.title}</div>
                    </td>
                    <td className="font-semibold">${item.currentBidPrice.toFixed(2)}</td>
                    <td>{item.timeLeft}</td>
                    <td className='text-center'>
                      <button
                        aria-label={likedItems[item.id] ? "Favorited" : "Add to favorites"}
                        onClick={() => handleLike(item.id)}
                        className={`text-xl transition-all ${
                          likedItems[item.id] ? "text-red-500 cursor-not-allowed" : "text-gray-500 hover:text-red-400"
                        }`}
                        disabled={likedItems[item.id]}
                      >
                        {likedItems[item.id] ? <FaHeart /> : <GoHeart />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Favorites Panel */}
        <div className='w-1/3 rounded-box border border-base-content/5 bg-base-100 h-fit'>
          <div className='p-7'>
            <h2 className='flex justify-center py-4 items-center gap-2 text-lg font-semibold mb-4 border-b'>
              <GoHeart size={23} /> Favorite Items
            </h2>
            {showFavorites ? (
              <div className='space-y-4'>
                {Object.keys(likedItems).map((id) => {
                  const item = gallery.find(g => g.id === id);
                  return (
                    <div key={id} className='flex items-center gap-4 border-b pb-3'>
                      <img src={item?.image} alt={item?.title} className='w-12 h-12 rounded object-cover' />
                      <div className='flex-1'>
                        <p className='text-sm font-bold'>{item?.title}</p>
                        <p className='text-xs text-gray-500'>${item?.currentBidPrice?.toFixed(2)}</p>
                        <p>Bids: {item?.bidsCount}</p>
                      </div>
                      <button
                        onClick={() => handleRemove(id)}
                        className='text-red-500 hover:text-red-700 text-xs'
                      >
                        ❌
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className='text-center py-6'>
                <span className='text-lg font-bold'>No favorites yet</span><br />
                <span className='text-sm'>Click the heart icon on any item to add it to your favorites</span>
              </div>
            )}
            <div className='mt-4 text-md font-semibold border-t pt-2 flex justify-between'>
              <span>Total Bids Amount:</span>
              <span className='text-black font-bold'>${totalBidAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Gallery;
