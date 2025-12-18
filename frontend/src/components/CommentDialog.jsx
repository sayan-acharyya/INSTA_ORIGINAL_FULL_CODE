import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog'
import React, { useEffect, useState } from 'react'
import { MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts } from '@/redux/postSlice'
import axios from 'axios'
import { toast } from 'sonner'
import Comment from './Comment';
function CommentDialog({ open, setOpen }) {
    const [text, setText] = useState("")
    const { selectedPost, posts } = useSelector(store => store.post);
    const [comment, setComment] = useState([]);
     const { user } = useSelector(store => store.auth);
         
    const dispatch = useDispatch();
    useEffect(() => {
        if (selectedPost) {
            setComment(selectedPost.comments);
        }
    }, [selectedPost]);
    const changeEventHandler = (e) => {
        const inputText = e.target.value;
        if (inputText.trim()) {
            setText(inputText);
        } else {
            setText("");
        }
    }

    const sendMessageHandler = async () => {
        try {
            const res = await axios.post(`http://localhost:5000/api/v1/post/${selectedPost?._id}/comment`, { text }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });

            if (res.data.success) {
                const updatedCommentData = [...comment, res.data.comment];
                setComment(updatedCommentData);

                const updatedPostData = posts.map(p =>
                    p._id === selectedPost._id ? { ...p, comments: updatedCommentData } : p
                );
                dispatch(setPosts(updatedPostData));
                toast.success(res.data.message);
                setText("");
            }
        } catch (error) {
            console.log(error);
        }

    }

     


     

    return (
        <Dialog open={open}>
            <DialogContent onInteractOutside={() => setOpen(false)} className="max-w-5xl p-1 flex flex-col">
                <div className='flex flex-1'>
                    <div className='w-[50%]'>
                        <img
                            className=' w-full  h-[300px]   object-cover rounded-lg'
                            src={selectedPost?.image}
                            alt="" />
                    </div>
                    <div className='w-[70%] flex flex-col justify-between'>
                        <div className='flex items-center justify-between p-2'>
                            <div className='flex gap-3 items-center'>
                                <Link className=''>
                                    <Avatar>
                                        <AvatarImage src={selectedPost?.author?.profilePicture} className='border-1 border-black rounded-full' />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                </Link>
                                <div>
                                    <Link className='font-semibold text-md '>{selectedPost?.author?.username}</Link>
                                    {/* <span className='text-gray-600 text-sm'>Bio here....</span> */}
                                </div>
                            </div>
                            <Dialog>
                                <DialogTrigger asChild>
                                    <MoreHorizontal className='cursor-pointer' />
                                </DialogTrigger>
                                <DialogContent className='flex flex-col items-center'>

                                    <Button variant='ghost' className="cursor-pointer w-fit "  >Add to favorites</Button>
                                    <Button variant='ghost' className="cursor-pointer w-fit ">Delete</Button>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <hr />
                        <div className='flex-1 overflow-y-auto max-h-96 p-2'>
                            {
                                comment.map((comment) => <Comment key={comment._id} comment={comment} />)
                            }
                        </div>
                        <div className='p-2 '>
                            <div className='flex gap-2 items-center'>
                                <input
                                    value={text} onChange={changeEventHandler}
                                    className='w-full outline-none border border-gray-300 rounded-md p-0.5'
                                    type="text"
                                    placeholder='| Add a Comment... '
                                />
                                <Button
                                    className="text-white font-semibold rounded-lg bg-gradient-to-r from-pink-500 to-yellow-400  transition-all duration-300"
                                    disabled={!text.trim()}
                                    onClick={sendMessageHandler}
                                    variant="outline"
                                >send</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default CommentDialog;