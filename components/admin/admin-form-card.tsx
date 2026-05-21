export function AdminFormCard({
  title,
  description,
  fields
}: {
  title: string;
  description: string;
  fields: { label: string; type?: "input" | "textarea" | "select"; options?: string[] }[];
}) {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
      <p className="font-display text-2xl font-semibold">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{description}</p>
      <form className="mt-6 grid gap-4">
        {fields.map((field) => {
          if (field.type === "textarea") {
            return (
              <textarea
                key={field.label}
                placeholder={field.label}
                className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-ocean dark:border-white/10 dark:bg-white/5"
              />
            );
          }

          if (field.type === "select") {
            return (
              <select
                key={field.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-ocean dark:border-white/10 dark:bg-white/5"
              >
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            );
          }

          return (
            <input
              key={field.label}
              type="text"
              placeholder={field.label}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-ocean dark:border-white/10 dark:bg-white/5"
            />
          );
        })}
        <button type="submit" className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-ocean dark:bg-white dark:text-ink">
          Save Changes
        </button>
      </form>
    </div>
  );
}
