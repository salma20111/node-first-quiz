import { POSTS } from "@/app/DATA/posts";
import { notFound } from "next/navigation";

const PostPage = async ({ params }) => {
    const { PostId } = await params;
    console.log(PostId);
    console.log(params);
    const  post = POSTS.find((p) => p._id === PostId)
    if (!post) {
        return notFound()
    }
    const {_id , text} = post
    return (
    <section>
        <p>{text}</p>
    </section>
    )
    
    
};

export default PostPage;