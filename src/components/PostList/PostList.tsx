import classes from "./PostList.module.css";
import { IPost } from "@/models/IPost";

interface PostListProps {
    posts: IPost[];
    updatePost: (id: number) => void;
    deletePost: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, updatePost, deletePost }) => {
    return (
        <>
            <ul className={classes.posts}>
                {posts.map((post) => (
                    <li key={post.id} className={classes.post}>
                        <h3 className={classes.title}>{post.title}</h3>
                        <p className={classes.body}>{post.body}</p>
                        <br />
                        <button onClick={() => deletePost(post.id)}>Delete</button>
                        <button onClick={() => updatePost(post.id)}>Update</button>
                    </li>
                ))}
            </ul>
        </>
    );
};

export default PostList;
