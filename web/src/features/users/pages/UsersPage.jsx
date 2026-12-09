import { useEffect, useState } from "react";
import userService from "../services/userService.js";
import CreateUserFormDialog from "../components/CreateUserFormDialog.jsx";
import EditUserFormDialog from "../components/EditUserFormDialog.jsx";

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [permissionMessage, setPermissionMessage] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoading(true);
        setError("");
        setPermissionMessage("");

        const result = await userService.getUsers();

        setUsers(result);
      } catch (error) {
        if (error.response?.status === 403) {
          setPermissionMessage(error.response?.data?.message);
        } else {
          setError(error.response?.data?.message);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, [refreshKey]);

  const handleCreateSuccess = () => {
    setShowCreateForm(false);

    setRefreshKey((previous) => previous + 1);
  };

  const handleEditSuccess = () => {
    setSelectedUser(null);

    setRefreshKey((previous) => previous + 1);
  };

  const handleDeactivate = async (user) => {
    const confirmed = window.confirm(`Are you sure you want to deactivate ${user.name}?`);

    if (!confirmed) return;

    try {
      await userService.deactivateUser(user.id);

      setRefreshKey((previous) => previous + 1);
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  const handleActivate = async (user) => {
    const confirmed = window.confirm(`Are you sure you want to activate ${user.name}?`);

    if (!confirmed) return;

    try {
      await userService.activateUser(user.id);

      setRefreshKey((previous) => previous + 1);
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  const handleDelete = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${user.name}? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await userService.deleteUser(user.id);

      setRefreshKey((previous) => previous + 1);
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
          <p className="mt-2 text-sm text-slate-600">Manage users and their access permissions.</p>
        </div>

        {!showCreateForm && (
          <button
            type="button"
            onClick={() => setShowCreateForm(true)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            + Add User
          </button>
        )}
      </div>

      {showCreateForm && (
        <CreateUserFormDialog
          onSuccess={handleCreateSuccess}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

      {selectedUser && (
        <EditUserFormDialog
          user={selectedUser}
          onSuccess={handleEditSuccess}
          onCancel={() => setSelectedUser(null)}
        />
      )}

      <div className="mt-8">
        {isLoading && <p className="text-slate-500">Loading users...</p>}

        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}

        {permissionMessage && (
          <p className="py-6 text-center text-sm text-slate-500">{permissionMessage}</p>
        )}

        {!isLoading && !error && !permissionMessage && (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Offices</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 font-medium text-slate-800">{user.name}</td>

                    <td className="px-6 py-4 text-slate-600">{user.email}</td>

                    <td className="px-6 py-4 text-slate-600">
                      {user.offices.length > 0
                        ? user.offices.map((office) => office.name).join(", ")
                        : "-"}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          user.is_active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                        }`}
                      >
                        {user.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedUser(user)}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          Edit
                        </button>

                        {user.is_active ? (
                          <button
                            type="button"
                            onClick={() => handleDeactivate(user)}
                            className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                          >
                            Deactivate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleActivate(user)}
                            className="rounded-lg border border-green-200 px-3 py-1.5 text-xs font-medium text-green-600 hover:bg-green-50"
                          >
                            Activate
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(user)}
                          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">No users available.</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default UsersPage;
