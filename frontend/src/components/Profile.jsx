import React, { useEffect, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link, useParams } from 'react-router-dom';
import useGetUserProfile from '@/hooks/useGetUserProfile';
import { useSelector } from 'react-redux';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AtSign, Heart, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

function Profile() {
  const params = useParams();
  const userId = params.id;
  useGetUserProfile(userId);
  const [activeTab, setActiveTab] = useState('posts');

  const { userProfile, user } = useSelector(store => store.auth);

  const isLoggedInUserProfile = user?._id === userProfile?._id;
  const [isFollowing, setIsFollowing] = useState(false);


  const handleTabChange = (tab) => {
    setActiveTab(tab);
  }
   

  // 🔁 Follow / Unfollow Handler
  const handleFollowToggle = async () => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/v1/user/followorunfollow/${userProfile?._id}`,
        {},
        { withCredentials: true }
      );

      setIsFollowing(prev => !prev);
      toast.success(res.data.message);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong.");
    }
  };




  useEffect(() => {
    if (userProfile && user) {
      setIsFollowing(user?.following?.includes(userProfile?._id));
    }
  }, [userProfile, user]);

  const displayedPost = activeTab === 'posts' ? userProfile?.posts : userProfile?.bookmarks;

  return (
    <div className='flex mx-w-5xl justify-center mx-auto pl-10'>
      <div className='flex flex-col gap-20 p-8'>
        <div className='grid grid-cols-2'>
          <section className='flex justify-center items-center'>
            <Avatar className="h-32 w-32">
              <AvatarImage src={userProfile?.profilePicture} alt="profilePhoto" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </section>
          <section>
            <div className='flex flex-col gap-5 '>
              <div className='flex items-center gap-3'>
                <span className='font-semibold text-xl'>{userProfile?.username}</span>
                {
                  isLoggedInUserProfile ? (
                    <>
                      <Link to="/account/edit"><Button variant='secondary' className='hover:bg-gray-300 h-8'>Edit Profile</Button></Link>
                      <Button variant='secondary' className='hover:bg-gray-300 h-8 '>View archive</Button>
                      <Button variant='secondary' className='hover:bg-gray-300 h-8  '>Add tools</Button>
                    </>
                  ) : (
                  isFollowing ? (
                    <>
                      <Button onClick={handleFollowToggle} variant='secondary' className='h-8'>UnFollow</Button>
                      <Button variant='secondary' className='h-8'>Message</Button>
                    </>
                  ) : (
                    <Button onClick={handleFollowToggle} variant='secondary' className='bg-[#0095f6] hover:bg-[#3192d2] h-8 text-white'>Follow</Button>
                  )
                )
                }

              </div>
              <div className='flex items-center gap-20'>
                <p  ><span className='font-semibold '>{userProfile?.posts.length}</span> Posts</p>
                <p ><span className='font-semibold '>{userProfile?.followers.length} </span> followers</p>
                <p ><span className='font-semibold '>{userProfile?.following.length}</span> following</p>
              </div>
              <div className='flex flex-col gap-1'>
                <span className='font-semibold'>{userProfile?.bio || "Bio here..."}🌍</span>
                <Badge className="text-white w-fit  font-semibold rounded-lg bg-gradient-to-r from-pink-500 to-yellow-400  transition-all duration-300 border border-yellow-200">@ {userProfile?.username}</Badge>
                <span>📸 Snap. Edit. Post. || 🌸 Breathe. Smile. Glow. </span>
                <span>💫 Just good vibes only && ✍️ Scribble. Frame. Inspire. </span>
                <span>🫶 Follow the journey || 💫 Mood. Moment. Magic.</span>
                <span>🤝 DM for collaboration </span>
              </div>
            </div>
          </section>
        </div>
        <div className='border-t border-gray-200'>
          <div className='flex items-center justify-around gap-10 text-sm'>
            <span className={`py-3 cursor-pointer ${activeTab === 'posts' ? 'font-bold border-b-4 border-black' : ''}`} onClick={() => handleTabChange('posts')}>
              POSTS
            </span>
            <span className={`py-3 cursor-pointer ${activeTab === 'saved' ? 'font-bold border-b-4 border-black' : ''}`} onClick={() => handleTabChange('saved')}>
              SAVED
            </span>
            {/* <span className='py-3 cursor-pointer'>REELS</span>
            <span className='py-3 cursor-pointer'>TAGS</span> */}
          </div>
          <div className='grid grid-cols-3 gap-2'>
            {
              displayedPost?.map((post) => {
                return (
                  <div key={post?._id} className='relative group cursor-pointer'>
                    <img src={post.image} alt='postimage' className='rounded-sm my-2 w-full aspect-square object-cover h-[300px]' />
                    <div className='absolute mt-2 inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 group-hover:opacity-70 transition-opacity duration-300 rounded-md h-[300px]'>
                      <div className='flex items-center text-white space-x-4'>
                        <button className='flex items-center gap-2 hover:text-gray-300'>
                          <Heart />
                          <span>{post?.likes.length}</span>
                        </button>
                        <button className='flex items-center gap-2 hover:text-gray-300'>
                          <MessageCircle />
                          <span>{post?.comments.length}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile