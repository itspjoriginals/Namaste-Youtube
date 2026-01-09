import { USER_ICON } from "../utils/constants";

/* ---------------- MOCK DATA (IMPROVED) ---------------- */
const commentsData = [
  {
    id: 1,
    name: "Prashant Jha",
    text: "This video is really helpful 🔥",
    replies: [
      {
        id: 11,
        name: "Amit Sharma",
        text: "Totally agree with you!",
        replies: [
          {
            id: 111,
            name: "Neha Singh",
            text: "Same here 🙌",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Rahul Verma",
    text: "Can you explain this topic in more depth?",
    replies: [
      {
        id: 21,
        name: "Prashant Jha",
        text: "Sure, will cover it in the next video 👍",
        replies: [],
      },
    ],
  },
];

/* ---------------- SINGLE COMMENT ---------------- */
const Comment = ({ data }) => {
  const { name, text } = data;

  return (
    <div className="flex gap-3 py-3">
      {/* Avatar */}
      <img
        src={USER_ICON}
        alt="user"
        className="w-10 h-10 rounded-full object-cover flex-shrink-0"
      />

      {/* Content */}
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-900">{name}</p>
        <p className="text-sm text-gray-700 mt-1 leading-relaxed">
          {text}
        </p>

        {/* Actions */}
        <div className="flex gap-6 text-xs text-gray-500 mt-2">
          <span className="cursor-pointer hover:text-black font-medium">
            Like
          </span>
          <span className="cursor-pointer hover:text-black font-medium">
            Reply
          </span>
        </div>
      </div>
    </div>
  );
};

/* ---------------- RECURSIVE COMMENTS LIST ---------------- */
const CommentsList = ({ comments, level = 0 }) => {
  if (!comments?.length) return null;

  return (
    <>
      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{ marginLeft: level * 24 }}   // SAFE indentation
          className="mt-2"
        >
          <Comment data={comment} />

          {/* Replies */}
          {comment.replies?.length > 0 && (
            <div className="border-l border-gray-200 ml-5 pl-4">
              <CommentsList
                comments={comment.replies}
                level={level + 1}
              />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

/* ---------------- COMMENTS CONTAINER ---------------- */
const CommentsContainer = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 bg-white">
      {/* Header */}
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        Comments ({commentsData.length})
      </h2>

      {/* Comments */}
      <div className="space-y-4">
        <CommentsList comments={commentsData} />
      </div>

      {/* Add Comment */}
      <div className="mt-10 pt-6 border-t border-gray-200">
        <div className="flex gap-4">
          <img
            src={USER_ICON}
            alt="Your profile"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="flex-1">
            <textarea
              rows="3"
              placeholder="Add a comment..."
              className="
                w-full
                px-4 py-3
                text-sm
                border border-gray-300
                rounded-xl
                resize-none
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />

            <div className="flex justify-end gap-3 mt-3">
              <button className="px-4 py-2 text-sm text-gray-600 hover:text-black">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition">
                Comment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentsContainer;
