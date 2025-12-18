 
import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import SuggestedUsers from './SuggestedUsers';
import { Badge } from './ui/badge';

const RightSidebar = () => {
  const { user } = useSelector(store => store.auth);
  return (
    <div className=' my-10  w-fit pr-32 ml-10'>
      <div className='flex items-center gap-2'>
        <Link to={`/profile/${user?._id}`}>
          <Avatar>
            <AvatarImage src={user?.profilePicture} alt="post_image" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Link>
        <div>
          <h1 className='font-semibold text-sm '>
            <Link to={`/profile/${user?._id}`}>
            {user?.username}  <Badge className="text-white font-semibold rounded-lg bg-gradient-to-r from-pink-500 to-yellow-400  transition-all duration-300">Author</Badge>
            </Link>
            </h1>
          <span className='text-gray-600 text-sm'>{user?.bio || 'Bio here...'}</span>
        </div>
      </div>
      <SuggestedUsers/>
    </div>
  )
}

export default RightSidebar
