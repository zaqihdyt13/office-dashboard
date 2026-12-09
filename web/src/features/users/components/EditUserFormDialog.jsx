import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editUserSchema } from "../schemas/userSchema.js";
import userService from "../services/userService.js";
import officeService from "../services/officeService.js";

const permissionOptions = [
  { value: "dashboard.charts", label: "Dashboard Charts" },
  { value: "dashboard.table", label: "Dashboard Table" },
  { value: "component-library.view", label: "Component Library" },
  { value: "users.manage", label: "User Management" },
];

const EditUserFormDialog = ({ user, onSuccess, onCancel }) => {
  const [offices, setOffices] = useState([]);
  const [isLoadingOffices, setIsLoadingOffices] = useState(true);
  const [officeError, setOfficeError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      password: "",
      permissions: user.permissions,
      officeIds: user.offices.map((office) => office.id),
    },
  });

  useEffect(() => {
    const fetchOffices = async () => {
      try {
        const result = await officeService.getOffices();

        setOffices(result);
      } catch (error) {
        setOfficeError(error.response?.data?.message);
      } finally {
        setIsLoadingOffices(false);
      }
    };

    fetchOffices();
  }, []);

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setSubmitError("");

      const userData = { ...data };

      if (!userData.password) {
        delete userData.password;
      }

      await userService.updateUser(user.id, userData);

      onSuccess();
    } catch (error) {
      setSubmitError(error.response?.data?.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-xl bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex min-h-0 flex-1 flex-col">
          <div className="shrink-0 border-b border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-800">Edit User</h2>
            <p className="mt-1 text-sm text-slate-500">
              Update user information and access permissions.
            </p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-6 scrollbar-none [&::-webkit-scrollbar]:hidden">
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
                <input
                  {...register("name")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                <input
                  type="email"
                  {...register("email")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Enter email"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  New Password
                </label>
                <input
                  type="password"
                  {...register("password")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
                  placeholder="Leave empty to keep current password"
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                )}
                <p className="mt-1 text-xs text-slate-500">
                  Only fill this field if you want to change the password.
                </p>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">Permissions</p>

                <div className="space-y-2">
                  {permissionOptions.map((permission) => (
                    <label
                      key={permission.value}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <input
                        type="checkbox"
                        value={permission.value}
                        {...register("permissions")}
                        className="h-4 w-4 rounded border-slate-300"
                      />
                      {permission.label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">Office Access</p>

                {isLoadingOffices && <p className="text-sm text-slate-500">Loading offices...</p>}

                {officeError && <p className="text-sm text-red-600">{officeError}</p>}

                {!isLoadingOffices && !officeError && (
                  <div className="space-y-2">
                    {offices.map((office) => (
                      <label
                        key={office.id}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <input
                          type="checkbox"
                          value={office.id}
                          {...register("officeIds")}
                          className="h-4 w-4 rounded border-slate-300"
                        />
                        {office.name}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {submitError && (
              <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{submitError}</p>
            )}
          </div>

          <div className="flex shrink-0 justify-end gap-3 border-t border-slate-200 bg-white p-6">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting || isLoadingOffices || !!officeError}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserFormDialog;
