import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { toast } from 'sonner';
import axios from 'axios';


function SuggestedUsers() {
    const { suggestedUsers, user } = useSelector(store => store.auth);
    const [followingState, setFollowingState] = useState({});

    // Handle Follow/Unfollow API Call
    const handleFollowToggle = async (targetUserId) => {
        try {
            const res = await axios.post(
                `http://localhost:5000/api/v1/user/followorunfollow/${targetUserId}`,
                {},
                { withCredentials: true }
            );

            // Toggle follow state
            setFollowingState((prev) => ({
                ...prev,
                [targetUserId]: !prev[targetUserId],
            }));

            toast.success(res.data.message);
        } catch (error) {
            console.error(error);
            toast.error("Action failed. Try again.");
        }
    };



    return (
        <div className='my-10'>
            <div className='flex items-center justify-between text-sm'>
                <h1 className='font-semibold text-gray-600'>Suggested for you</h1>
                <span className='font-medium cursor-pointer'>See All</span>
            </div>
            {
                suggestedUsers.map((user) => {
                    const isFollowing = followingState[user._id] ?? false;
                    return (
                        <div key={user._id} className='flex items-center justify-between my-5'>
                            <div className='flex items-center gap-2'>
                                <Link to={`/profile/${user?._id}`}>
                                    <Avatar>
                                        <AvatarImage src={user?.profilePicture} alt="post_image" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                </Link>
                                <div className='flex items-center justify-between'>
                                    <h1 className='font-semibold text-sm'>
                                        <Link to={`/profile/${user?._id}`}>
                                            {user?.username}
                                        </Link>
                                    </h1>
                                    <button
                                        onClick={() => handleFollowToggle(user._id)}
                                        className={`text-xs font-bold px-3 py-1 rounded transition ${isFollowing
                                                ? 'text-black bg-gray-200 hover:bg-gray-300'
                                                : 'text-[#3BADF8] hover:text-[#3495d6]'
                                            }`}
                                    >
                                        {isFollowing ? 'Unfollow' : 'Follow'}
                                    </button>
                                </div>
                            </div>
                             
                        </div>
                    )
                })
            }



        </div>
    )
}

export default SuggestedUsers