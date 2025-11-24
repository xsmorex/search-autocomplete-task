import { MapPinned, ShieldCheck, Zap } from 'lucide-react';

import { AddressCombobox } from '@/components/address-combobox';

const highlights = [
  {
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
    title: 'Quality',
    description: 'All matches come directly from adresses.json and are validated by the API.',
  },
  {
    icon: <Zap className="h-5 w-5 text-primary" />,
    title: 'Speed',
    description: 'The trie index returns up to 20 relevant suggestions in under 10 ms.',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
        <section className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            <MapPinned className="h-4 w-4" />
            Autocomplete for Norwegian addresses
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Find the right street address in just a few keystrokes
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              Search Norwegian street and postal addresses in real time. The API requires at
              least three characters before fetching results and returns the 20 best suggestions.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-primary/5">
          <AddressCombobox />
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item.title} className="flex gap-3 rounded-xl border border-slate-100 p-4">
                {item.icon}
                <div className="space-y-1">
                  <dt className="text-sm font-semibold text-slate-900">{item.title}</dt>
                  <dd className="text-sm text-muted-foreground">{item.description}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </div>
  );
}

export default App;
