import "./App.css";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import UserList from "@/components/UserList/UserList";
import { useEffect, useState } from "react";
import { fetchUsers } from "@/store/reducers/ActionCreator";
import { postAPI } from "@/services/PostService";
import PostList from "./components/PostList/PostList";
import { IPost } from "./models/IPost";

function App() {
    const dispatch = useAppDispatch();
    const [createPost] = postAPI.useCreatePostMutation();

    const {
        users,
        isLoading: isLoadingUsers,
        error: errorUsers,
    } = useAppSelector((state) => state.userReducer);

    const [limit] = useState(105);
    const handleCreatePost = async () => {
        const title = prompt("Title", "Title");
        const body = prompt("Body", "Body");

        await createPost({
            title,
            body,
        } as IPost);
    };
    const [updatePost] = postAPI.useUpdatePostMutation();
    const handleUpdatePost = async (id: number) => {
        const title = prompt("Title", "Title");
        const body = prompt("Body", "Body");
        if (title && body) {
            await updatePost({
                id,
                title,
                body,
            });
        }
    };
    const [deletePost] = postAPI.useDeletePostMutation();
    const handleDeletePost = async (id: number) => {
        await deletePost(id);
    };
    const {
        data: posts,
        isLoading,
        error,
        refetch,
    } = postAPI.useFetchPostsQuery(limit);
    useEffect(() => {
        dispatch(fetchUsers());
    }, []);
    return (
        <div>
            {isLoading && <h1>Loading...</h1>}
            {!isLoading && posts && (
                <PostList
                    updatePost={handleUpdatePost}
                    deletePost={handleDeletePost}
                    posts={posts}
                />
            )}
            {error && <h1>Произошла ошибка при загрузке постов</h1>}

            {isLoadingUsers && <h1>Loading...</h1>}
            {!isLoadingUsers && <UserList users={users} />}
            {errorUsers && <h1>{errorUsers}</h1>}
        </div>
    );
}

export default App;
