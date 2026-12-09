import Input from "../../../components/ui/Input.jsx";

const InputShowcase = ({ component }) => {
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

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Default Input</label>
          <Input placeholder="Enter your name" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email Input</label>
          <Input type="email" placeholder="Enter your email" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Password Input</label>
          <Input type="password" placeholder="Enter your password" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Disabled Input</label>
          <Input disabled placeholder="This input is disabled" />
        </div>
      </div>
    </section>
  );
};

export default InputShowcase;
