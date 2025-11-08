import { posts } from "../utils/data.js";
import default_user_img  from "../assets/default_user_img.png";

const PostCard = () => {
  return (
    <div className="grid grid-cols-3 gap-5 space-y-10">
      {posts.map((post) => (
        <div key={post.id} className="max-w-3xl">
          <div className="w-full h-60 flex justify-center items-center">
            <img
              src={post.poster}
              className="w-full h-full object-cover rounded-[15px] shadow"
            />
          </div>
          <h1 className="text-[1.2rem] font-semibold text-black mt-5 mb-2">
            {post.postTitle}
          </h1>
          <p className="text-gray-500 text-[1rem]">{post.postBody}</p>

          <div className="flex items-center gap-3 mt-5">
            <img
              src={
                post.profilePic === "No profile picture"
                  ? default_user_img
                  : post.profilePic
              }
              className="w-10 h-10 rounded-full object-cover"
            />
            <p>
              {post.userName} • {post.date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostCard;
