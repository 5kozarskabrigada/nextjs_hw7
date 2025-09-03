import Link from "next/link";

export const dynamic = "force-dynamic";

type User = {
    id: number;
    name: string;
};

const fetchUsers = async (): Promise<User[]> => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
};

export default async function UsersPage() {
    const users = await fetchUsers();

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Users</h1>
            <ul className="space-y-2">

                {users.map((user) => (
                    <li key={user.id}>
                        <Link
                            className="text-blue-600 hover:underline"
                            href={`/users/${user.id}`}>
                            {user.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
