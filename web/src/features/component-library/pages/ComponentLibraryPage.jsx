import { useEffect, useState } from "react";
import componentLibraryService from "../services/componentLibraryService.js";
import ButtonShowcase from "../components/ButtonShowcase.jsx";
import InputShowcase from "../components/InputShowcase.jsx";
import CardShowcase from "../components/CardShowcase.jsx";
import BadgeShowcase from "../components/BadgeShowcase.jsx";

const showcaseComponents = {
  Button: ButtonShowcase,
  Input: InputShowcase,
  Card: CardShowcase,
  Badge: BadgeShowcase,
};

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
        setPermissionMessage("");

        const result = await componentLibraryService.getComponents();

        setComponents(result);
      } catch (error) {
        if (error.response?.status === 403) {
          setPermissionMessage(error.response?.data?.message);
        } else {
          setError(error.response?.data?.message || "Failed to load component library.");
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

      <p className="mt-2 text-slate-600">
        Explore reusable UI components used throughout the application.
      </p>

      <div className="mt-8">
        {isLoading && <p className="text-slate-500">Loading components...</p>}

        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}

        {permissionMessage && (
          <p className="py-6 text-center text-sm text-slate-500">{permissionMessage}</p>
        )}

        {!isLoading && !error && !permissionMessage && (
          <div className="space-y-8">
            {components.map((component) => {
              const Showcase = showcaseComponents[component.name];

              if (!Showcase) {
                return null;
              }

              return <Showcase key={component.name} component={component} />;
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default ComponentLibraryPage;
