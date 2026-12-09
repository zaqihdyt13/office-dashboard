import Button from "../../../components/ui/Button.jsx";
import Badge from "../../../components/ui/Badge.jsx";

const UsersTable = ({ users, onEdit, onDeactivate, onActivate, onDelete }) => {
  return (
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
                <Badge variant={user.is_active ? "success" : "danger"}>
                  {user.is_active ? "Active" : "Inactive"}
                </Badge>
              </td>

              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => onEdit(user)}
                    className="px-3 py-1.5 text-xs"
                  >
                    Edit
                  </Button>

                  {user.is_active ? (
                    <Button
                      variant="danger"
                      onClick={() => onDeactivate(user)}
                      className="px-3 py-1.5 text-xs"
                    >
                      Deactivate
                    </Button>
                  ) : (
                    <Button
                      variant="secondary"
                      onClick={() => onActivate(user)}
                      className="border-green-200 text-green-600 hover:bg-green-50 px-3 py-1.5 text-xs"
                    >
                      Activate
                    </Button>
                  )}

                  <Button
                    variant="danger"
                    onClick={() => onDelete(user)}
                    className="px-3 py-1.5 text-xs"
                  >
                    Delete
                  </Button>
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
  );
};

export default UsersTable;
