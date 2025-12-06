
import Link from "next/link";
import { POSTS } from "@/app/DATA/posts";
import Post from "@/app/components/posts/post";
import classes from "./review.module.css"

export default function PostsPage() {
    return (
    <div className={classes["div"]}>
       <Link href="/review" className={classes["rev"]}>Review</Link>
       <h1 className={classes["title"]}>Posts Page</h1>
       <div  className={classes["post"]} >
       {POSTS.map((post,i)=> {
         const { _id , text} = post;
         return <Post key={_id} _id={_id} text={text}/>
            
         
       })}
       </div>
    </div>
    
   )
}