import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../store/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const Watchpage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <div className="flex justify-center bg-white">
      {/* PAGE WRAPPER */}
      <div className="w-full max-w-7xl px-4 py-6">

        {/* VIDEO + LIVE CHAT */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* VIDEO SECTION */}
          <div className="flex-1">
            <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden shadow">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* LIVE CHAT SECTION */}
          <div className="w-full lg:w-[360px] h-[520px] border border-gray-200 rounded-xl overflow-hidden">
            <LiveChat />
          </div>
        </div>

        {/* COMMENTS */}
        <div className="mt-8">
          <CommentsContainer />
        </div>
      </div>
    </div>
  );
};

export default Watchpage;
