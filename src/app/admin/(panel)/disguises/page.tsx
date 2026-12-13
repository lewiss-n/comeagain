import { listDisguises } from "@/lib/store";
import { addOption, addTheme, deleteDisguise, toggleDisguise } from "../../actions";
import { Card, PageTitle } from "../ui";

function Toggle({ id, kind, active }: { id: number; kind: "theme" | "option"; active: number }) {
  return (
    <form action={toggleDisguise}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="kind" value={kind} />
      <button className="text-xs font-semibold underline underline-offset-2 hover:text-plum">{active ? "Hide" : "Show"}</button>
    </form>
  );
}
function Del({ id, kind }: { id: number; kind: "theme" | "option" }) {
  return (
    <form action={deleteDisguise}>
      <input type="hidden" name="id" value={id} /><input type="hidden" name="kind" value={kind} />
      <button className="text-xs font-semibold text-ink-soft underline underline-offset-2 hover:text-cherry">Delete</button>
    </form>
  );
}

export default function DisguisesPage() {
  const themes = listDisguises(true);
  return (
    <>
      <PageTitle>Parcel disguises</PageTitle>
      <p className="-mt-3 mb-6 text-ink-soft max-w-2xl">
        Customers pick one of these at checkout. Each option has a sticker code that shows on the order, so you know which sticker to put on the box.
        Past orders keep the name and code they were placed with.
      </p>
      <div className="space-y-4">
        {themes.map((t) => (
          <Card key={t.id} className={`p-5 sm:p-6 ${t.active ? "" : "opacity-60"}`}>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{t.icon}</span>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{t.name} {!t.active && <span className="text-sm font-sans text-ink-soft">(hidden)</span>}</h2>
                <p className="text-sm text-ink-soft">{t.blurb}</p>
              </div>
              <div className="flex gap-3"><Toggle id={t.id} kind="theme" active={t.active} /><Del id={t.id} kind="theme" /></div>
            </div>
            <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {t.options.map((o) => (
                <li key={o.id} className={`flex items-center gap-3 rounded-2xl bg-cream p-3 ${o.active ? "" : "opacity-50"}`}>
                  <span className="text-2xl">{o.icon}</span>
                  <div className="flex-1 min-w-0"><p className="font-semibold truncate">{o.name}</p><p className="font-mono text-xs text-ink-soft">{o.sticker_code}</p></div>
                  <div className="flex flex-col items-end gap-1"><Toggle id={o.id} kind="option" active={o.active} /><Del id={o.id} kind="option" /></div>
                </li>
              ))}
            </ul>
            <form action={addOption} className="mt-4 grid grid-cols-[70px_1fr] sm:grid-cols-[70px_1fr_160px_auto] gap-2">
              <input type="hidden" name="theme_id" value={t.id} />
              <input name="icon" className="input text-center" placeholder="🍋" aria-label="Emoji" />
              <input name="name" className="input" placeholder="New option, e.g. Lemons" required aria-label="Option name" />
              <input name="sticker_code" className="input font-mono" placeholder="Code (auto)" aria-label="Sticker code" />
              <button className="btn btn-ghost col-span-2 sm:col-span-1">Add option</button>
            </form>
          </Card>
        ))}
      </div>
      <Card className="mt-6 p-5 sm:p-6">
        <h2 className="font-bold text-lg">New theme</h2>
        <form action={addTheme} className="mt-3 grid grid-cols-[70px_1fr] sm:grid-cols-[70px_1fr_2fr_auto] gap-2">
          <input name="icon" className="input text-center" placeholder="🎁" aria-label="Emoji" />
          <input name="name" className="input" placeholder="Theme name" required aria-label="Theme name" />
          <input name="blurb" className="input col-span-2 sm:col-span-1" placeholder="Short description" aria-label="Description" />
          <button className="btn btn-primary col-span-2 sm:col-span-1">Add theme</button>
        </form>
      </Card>
    </>
  );
}
