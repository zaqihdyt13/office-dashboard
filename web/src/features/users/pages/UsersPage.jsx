import { useEffect, useState } from "react";
import userService from "../services/userService.js";
import CreateUserFormDialog from "../components/CreateUserFormDialog.jsx";
import EditUserFormDialog from "../components/EditUserFormDialog.jsx";
import UsersTable from "../components/UsersTable.jsx";
import Button from "../../../components/ui/Button.jsx";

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

        {!showCreateForm && <Button onClick={() => setShowCreateForm(true)}>+ Add User</Button>}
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
          <UsersTable
            users={users}
            onEdit={setSelectedUser}
            onDeactivate={handleDeactivate}
            onActivate={handleActivate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </main>
  );
};

export default UsersPage;
