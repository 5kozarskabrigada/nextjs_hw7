import Link from "next/link";

export const dynamicParams = false;

type UserDetail = {
    id: number;
    name: string;
};

const fetchUser = async (id: string): Promise<UserDetail> => {

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) throw new Error("User not found");

    return res.json();
};


export async function generateStaticParams() {
    
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users: UserDetail[] = await res.json();

    return users.slice(0, 5).map((user) => ({ id: user.id.toString() }));
}


export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const user = await fetchUser(id);

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
            <a href={`/users/${id}/posts`} className="text-blue-500 hover:underline">
                View Posts
            </a>
        </div>
    )
}
