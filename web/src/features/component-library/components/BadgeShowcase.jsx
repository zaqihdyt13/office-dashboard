import Badge from "../../../components/ui/Badge.jsx";

const BadgeShowcase = ({ component }) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-800">{component.name}</h2>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
            {component.category}
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-500">{component.description}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="success">Active</Badge>
          <Badge variant="danger">Inactive</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="info">Information</Badge>
        </div>
      </div>
    </section>
  );
};

export default BadgeShowcase;
