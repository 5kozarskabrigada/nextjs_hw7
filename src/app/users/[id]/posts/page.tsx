export const dynamicParams = true;

type Post = {
    id: number;
    title: string;
};

const fetchUserPosts = async (id: string): Promise<Post[]> => {

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}/posts`);

    if (!res.ok) throw new Error("Failed to fetch posts");

    return res.json();
};



export default async function UserPostsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params; 
    const posts = await fetchUserPosts(id);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Posts by User {id}</h1>
            
            <ul className="space-y-2">
                {posts.map((post: { id: number; title: string }) => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    );
}