import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../store/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import { YOUTUBE_VIDEO_URL } from "../utils/constants";

const Watchpage = () => {
  const [videos, setVideos] = useState ([]);
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

    useEffect(() => {
      getVideos();
    }, []);
  
  const getVideos = async () => {
    try {
      const res = await fetch(YOUTUBE_VIDEO_URL);
  
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
  
      const json = await res.json();
      setVideos(json.items);
    } catch (error) {
      console.error("YouTube API error:", error);
    }
  };

  return (
    <div className="flex ml-10 bg-white ">
      {/* MAIN CONTENT */}
      <div className="w-full max-w-4xl py-6">
        
        {/* VIDEO PLAYER */}
        <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden shadow-sm">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* SPACING */}
        <div className="mt-6">
          {/* COMMENTS SECTION */}
          <CommentsContainer />
        </div>
      </div>
    </div>
  );
};

export default Watchpage;
