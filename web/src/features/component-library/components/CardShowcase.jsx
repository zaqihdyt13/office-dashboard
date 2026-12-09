import Card from "../../../components/ui/Card.jsx";

const CardShowcase = ({ component }) => {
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-slate-500">Total Records</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">120</h3>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-slate-800">Example Card</h3>
          <p className="mt-2 text-sm text-slate-600">
            This card demonstrates how reusable content can be displayed.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default CardShowcase;
