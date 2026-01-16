
function UserCard({ item }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6">
            <div className="flex items-center space-x-4 mb-6">
                <img
                    src={item.image}
                    alt={item.firstName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                />
                <div>
                    <h3 className="text-xl font-bold text-gray-900">
                        {item.firstName} {item.lastName}
                    </h3>
                    <p className="text-sm text-gray-500">@{item.username}</p>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Age</span>
                    <span className="font-medium">{item.age}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Gender</span>
                    <span className="font-medium capitalize">{item.gender}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Role</span>
                    <span className="font-medium">{item.role}</span>
                </div>
            </div>
        </div>
    )
}

export default UserCard