import { useState, useEffect } from "react";
import React from "react";
import "./Feed.css";
import Post from "../Post/Post";
import axios from "axios";
import Skeleton from "../skeleton/Skeleton";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    const fetchPosts = async () => {
      try {
        const res = await axios.get("/api/videos");
        setPosts(res.data);
      } catch (err) {
        console.log(err);
      }
      setIsLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <div className="feed">
      {isLoading ? (
        <Skeleton />
      ) : (
        posts.map((post) => <Post key={post.id} post={post} />)
      )}
    </div>
  );
};

export default Feed;
