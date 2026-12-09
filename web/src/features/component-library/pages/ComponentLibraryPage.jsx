import { useEffect, useState } from "react";
import componentLibraryService from "../services/componentLibraryService.js";

const ComponentLibraryPage = () => {
  const [components, setComponents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [permissionMessage, setPermissionMessage] = useState("");

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        setIsLoading(true);
        setError("");

        const result = await componentLibraryService.getComponents();

        setComponents(result);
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

    fetchComponents();
  }, []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-slate-800">Component Library</h1>

      <p className="mt-2 text-slate-600">Explore the available UI components.</p>

      <div className="mt-8">
        {isLoading && <p className="text-slate-500">Loading components...</p>}

        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}

        {permissionMessage && (
          <p className="py-6 text-center text-sm text-slate-500">{permissionMessage}</p>
        )}

        {!isLoading && !error && !permissionMessage && (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {components.map((component) => (
                <div
                  key={component.name}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold text-slate-800">{component.name}</h2>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                      {component.category}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {component.description}
                  </p>
                </div>
              ))}
            </div>

            {components.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">No components available.</p>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default ComponentLibraryPage;
