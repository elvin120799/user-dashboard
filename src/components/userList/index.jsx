import UserCard from "../userCard"

function UserList({ data }) {
    return (
        <div><h1 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            User Profile Cards
        </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {data.map((item, index) => (

                    < UserCard item={item} key={index} />

                ))}
            </div>
        </div>
    )
}

export default UserList