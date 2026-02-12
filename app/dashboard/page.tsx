export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg">Total Posts</h2>
          <p className="text-3xl font-bold">12</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg">Users</h2>
          <p className="text-3xl font-bold">248</p>
        </div>

        <div className="bg-purple-500 text-white p-6 rounded-lg shadow">
          <h2 className="text-lg">Comments</h2>
          <p className="text-3xl font-bold">1,024</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>

        <div className="bg-white rounded-lg shadow divide-y">
          <div className="p-4">📝 New post published</div>
          <div className="p-4">💬 New comment added</div>
          <div className="p-4">👤 New user registered</div>
        </div>
      </div>
    </div>
  );
}
