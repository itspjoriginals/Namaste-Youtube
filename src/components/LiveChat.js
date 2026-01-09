import { useDispatch, useSelector } from "react-redux";
import ChatMessage from "./ChatMessage";
import { useEffect, useState } from "react";
import { addMessage } from "../store/chatSlice";
import { generateRandomComment, generateRandomName } from "../utils/helper";

const LiveChat = () => {
    const dispatch =useDispatch();
    const chatMessages = useSelector((store) => store.chat.messages); 
    const [liveMessage, setLiveMessage] = useState("");
    useEffect(() => {

        const i = setInterval(() => {
            console.log('API Polling');

            dispatch(addMessage({
                name: generateRandomName(),
                message: generateRandomComment(),
            }))
        }, 1000);

        return () => clearInterval(i);
    }, []);
  return (
    <div className="h-full flex flex-col bg-slate-100 rounded-xl">
      
      {/* HEADER */}
      <div className="px-4 py-3 border-b border-gray-300 bg-white font-semibold text-sm">
        Live Chat
      </div>

      {/* MESSAGES */}
      <div className="flex-1  overflow-y-auto px-4 py-3 space-y-3 flex flex-col-reverse ">
        {chatMessages.map((c, index) => <ChatMessage name={c.name} 
        key={index} message={c.message} />)}
      </div>

      {/* INPUT */}
      <div className="border-t border-gray-300 bg-white px-3 py-2">
        <form
        onSubmit={(e) => {
            e.preventDefault();
            dispatch(addMessage({
              name: "Prashant Kr Jha",
              message: liveMessage,
            }))
            setLiveMessage("");
          }}
         className="flex items-center gap-2">
          <input
          value={liveMessage}
          onChange={(e) => setLiveMessage(e.target.value)}
            type="text"
            placeholder="Say something..."
            className="
              flex-1
              px-3 py-2
              text-sm
              border border-gray-300
              rounded-full
              focus:outline-none
              focus:ring-1
              focus:ring-blue-500
            "
          />
          <button
           className="
            px-4 py-2
            text-sm
            bg-blue-600
            text-white
            rounded-full
            hover:bg-blue-700
          ">
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default LiveChat;
