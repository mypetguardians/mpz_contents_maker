"use client";

import { useMemo, useState } from "react";

const outputSizes = ["1080x1350", "1080x1080", "1080x1920"] as const;

const sampleTemplates = [
  {
    id: "warm",
    name: "Warm Shelter Story",
    description: "Soft editorial layout for adoption campaigns.",
  },
  {
    id: "clear",
    name: "Clear Profile Cards",
    description: "Dense profile layout for multiple animals.",
  },
];

const sampleAnimals = [
  {
    id: "mong",
    name: "Mong",
    breed: "Mixed",
    age: "2 years",
    gender: "Male",
    weight: "5.2kg",
    region: "Seoul",
    shelter: "MPZ Center",
    tag: "Calm",
  },
  {
    id: "choco",
    name: "Choco",
    breed: "Poodle",
    age: "4 years",
    gender: "Female",
    weight: "4.1kg",
    region: "Incheon",
    shelter: "Happy Shelter",
    tag: "Friendly",
  },
  {
    id: "haru",
    name: "Haru",
    breed: "Jindo Mix",
    age: "1 year",
    gender: "Male",
    weight: "8.7kg",
    region: "Gyeonggi",
    shelter: "Care House",
    tag: "Active",
  },
  {
    id: "dali",
    name: "Dali",
    breed: "Korean Shorthair",
    age: "3 years",
    gender: "Female",
    weight: "3.6kg",
    region: "Busan",
    shelter: "Cat Home",
    tag: "Gentle",
  },
];

type AnimalId = (typeof sampleAnimals)[number]["id"];

export default function CampaignPage() {
  const [title, setTitle] = useState("May adoption campaign");
  const [subtitle, setSubtitle] = useState("Meet animals waiting for a family");
  const [outputSize, setOutputSize] =
    useState<(typeof outputSizes)[number]>("1080x1350");
  const [templateId, setTemplateId] = useState(sampleTemplates[0].id);
  const [selectedAnimalIds, setSelectedAnimalIds] = useState<AnimalId[]>([
    "mong",
    "choco",
    "haru",
  ]);
  const [coverAnimalIds, setCoverAnimalIds] = useState<AnimalId[]>([
    "mong",
    "haru",
  ]);

  const selectedAnimals = useMemo(
    () =>
      selectedAnimalIds
        .map((id) => sampleAnimals.find((animal) => animal.id === id))
        .filter((animal): animal is (typeof sampleAnimals)[number] =>
          Boolean(animal),
        ),
    [selectedAnimalIds],
  );

  const pageCount = selectedAnimals.length + 2;

  function toggleSelectedAnimal(id: AnimalId) {
    setSelectedAnimalIds((current) => {
      if (current.includes(id)) {
        setCoverAnimalIds((coverIds) =>
          coverIds.filter((coverId) => coverId !== id),
        );
        return current.filter((animalId) => animalId !== id);
      }

      return [...current, id];
    });
  }

  function toggleCoverAnimal(id: AnimalId) {
    if (!selectedAnimalIds.includes(id)) {
      return;
    }

    setCoverAnimalIds((current) =>
      current.includes(id)
        ? current.filter((animalId) => animalId !== id)
        : [...current, id],
    );
  }

  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
        <header className="flex flex-col gap-2 border-b border-neutral-200 pb-5">
          <p className="text-sm font-medium text-emerald-700">MPZ contents maker</p>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-normal">
                Campaign workspace
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600">
                Sample-only prototype for campaign setup, template choice, animal
                selection, preview order, and disabled download controls.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <StatusItem label="Selected" value={`${selectedAnimals.length}`} />
              <StatusItem label="Pages" value={`${pageCount}`} />
              <StatusItem label="Cover" value={`${coverAnimalIds.length}`} />
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="flex flex-col gap-4">
            <Panel title="Campaign">
              <label className="flex flex-col gap-2 text-sm font-medium">
                Campaign title
                <input
                  className="h-11 rounded-md border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-emerald-700"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Subtitle
                <input
                  className="h-11 rounded-md border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-emerald-700"
                  value={subtitle}
                  onChange={(event) => setSubtitle(event.target.value)}
                />
              </label>
              <label className="flex flex-col gap-2 text-sm font-medium">
                Output size
                <select
                  className="h-11 rounded-md border border-neutral-300 bg-white px-3 text-sm outline-none focus:border-emerald-700"
                  value={outputSize}
                  onChange={(event) =>
                    setOutputSize(event.target.value as typeof outputSize)
                  }
                >
                  {outputSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            </Panel>

            <Panel title="Templates">
              <div className="flex flex-col gap-3">
                {sampleTemplates.map((template) => {
                  const isSelected = template.id === templateId;

                  return (
                    <button
                      key={template.id}
                      className={`rounded-md border p-4 text-left transition ${
                        isSelected
                          ? "border-emerald-700 bg-emerald-50"
                          : "border-neutral-300 bg-white hover:border-neutral-500"
                      }`}
                      type="button"
                      onClick={() => setTemplateId(template.id)}
                    >
                      <span className="block text-sm font-semibold">
                        {template.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-neutral-600">
                        {template.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Panel>
          </aside>

          <div className="flex flex-col gap-6">
            <Panel title="Animal selection">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {sampleAnimals.map((animal) => {
                  const isSelected = selectedAnimalIds.includes(animal.id);
                  const isCover = coverAnimalIds.includes(animal.id);

                  return (
                    <article
                      key={animal.id}
                      className={`flex min-h-64 flex-col overflow-hidden rounded-md border bg-white ${
                        isSelected ? "border-emerald-700" : "border-neutral-300"
                      }`}
                    >
                      <button
                        className="flex flex-1 flex-col text-left"
                        type="button"
                        onClick={() => toggleSelectedAnimal(animal.id)}
                      >
                        <div className="flex h-28 items-center justify-center bg-neutral-800 text-2xl font-semibold text-white">
                          {animal.name.slice(0, 1)}
                        </div>
                        <div className="flex flex-1 flex-col gap-3 p-4">
                          <div>
                            <h3 className="text-lg font-semibold">
                              {animal.name}
                            </h3>
                            <p className="text-sm text-neutral-600">
                              {animal.breed} · {animal.region}
                            </p>
                          </div>
                          <dl className="grid grid-cols-2 gap-2 text-xs text-neutral-700">
                            <Info label="Age" value={animal.age} />
                            <Info label="Gender" value={animal.gender} />
                            <Info label="Weight" value={animal.weight} />
                            <Info label="Tag" value={animal.tag} />
                          </dl>
                        </div>
                      </button>
                      <label className="flex items-center gap-2 border-t border-neutral-200 px-4 py-3 text-sm">
                        <input
                          checked={isCover}
                          disabled={!isSelected}
                          type="checkbox"
                          onChange={() => toggleCoverAnimal(animal.id)}
                        />
                        Include on cover
                      </label>
                    </article>
                  );
                })}
              </div>
            </Panel>

            <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
              <Panel title="Preview order">
                <div className="flex flex-col gap-3">
                  <PreviewRow
                    eyebrow="Page 01"
                    title="Cover"
                    detail={`${coverAnimalIds.length} cover animals selected`}
                  />
                  {selectedAnimals.map((animal, index) => (
                    <PreviewRow
                      key={animal.id}
                      eyebrow={`Page ${String(index + 2).padStart(2, "0")}`}
                      title={animal.name}
                      detail={`${animal.shelter} · ${animal.region}`}
                    />
                  ))}
                  <PreviewRow
                    eyebrow={`Page ${String(pageCount).padStart(2, "0")}`}
                    title="Ending"
                    detail="CTA and shelter information"
                  />
                </div>
              </Panel>

              <Panel title="Download">
                <div className="flex flex-col gap-3">
                  <button
                    className="h-11 rounded-md bg-neutral-300 px-4 text-sm font-medium text-neutral-600"
                    disabled
                    type="button"
                  >
                    Download selected PNG
                  </button>
                  <button
                    className="h-11 rounded-md bg-neutral-300 px-4 text-sm font-medium text-neutral-600"
                    disabled
                    type="button"
                  >
                    Download ZIP
                  </button>
                  <p className="text-xs leading-5 text-neutral-500">
                    Export is intentionally disabled in Milestone 1.
                  </p>
                </div>
              </Panel>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function Panel({
  children,
  title,
}: Readonly<{
  children: React.ReactNode;
  title: string;
}>) {
  return (
    <section className="rounded-md border border-neutral-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-base font-semibold">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

function StatusItem({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div className="rounded-md border border-neutral-200 bg-white px-4 py-3">
      <p className="text-xs text-neutral-500">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function Info({
  label,
  value,
}: Readonly<{
  label: string;
  value: string;
}>) {
  return (
    <div>
      <dt className="text-neutral-500">{label}</dt>
      <dd className="font-medium text-neutral-900">{value}</dd>
    </div>
  );
}

function PreviewRow({
  detail,
  eyebrow,
  title,
}: Readonly<{
  detail: string;
  eyebrow: string;
  title: string;
}>) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-neutral-200 bg-neutral-50 px-4 py-3">
      <div>
        <p className="text-xs font-medium text-emerald-700">{eyebrow}</p>
        <h3 className="mt-1 text-sm font-semibold">{title}</h3>
      </div>
      <p className="max-w-52 text-right text-xs leading-5 text-neutral-600">
        {detail}
      </p>
    </div>
  );
}
