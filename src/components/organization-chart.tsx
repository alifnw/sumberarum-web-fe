import Image from "next/image";
import type { Official } from "@/lib/types";
import { initials } from "@/lib/utils";

type ChartOfficial = Omit<Official, "children">;

type OfficialGroup = {
  key: string;
  label: string;
  leader?: ChartOfficial;
  members: ChartOfficial[];
};

function officialKey(official: ChartOfficial) {
  return typeof official.id === "number"
    ? `id:${official.id}`
    : `${official.position}:${official.name}`.toLocaleLowerCase("id-ID");
}

function ordered(officials: ChartOfficial[]) {
  return officials
    .map((official, index) => ({ official, index }))
    .sort(
      (left, right) =>
        (left.official.sort_order ?? left.index) -
        (right.official.sort_order ?? right.index),
    )
    .map(({ official }) => official);
}

/**
 * The public API can return either a nested tree or a flat collection. Flatten
 * both shapes first so an old or malformed parent chain cannot turn the chart
 * into a long, broken column.
 */
function flattenOfficials(officials: Official[]) {
  const flattened = new Map<string, ChartOfficial>();

  const visit = (official: Official, inheritedParentId?: number) => {
    const { children, ...record } = official;
    const normalized: ChartOfficial = {
      ...record,
      parent_id: record.parent_id ?? inheritedParentId ?? null,
    };
    const key = officialKey(normalized);
    const existing = flattened.get(key);

    flattened.set(key, existing ? { ...existing, ...normalized } : normalized);

    children?.forEach((child) =>
      visit(child, typeof official.id === "number" ? official.id : undefined),
    );
  };

  officials.forEach((official) => visit(official));
  return ordered(Array.from(flattened.values()));
}

function searchable(official: ChartOfficial) {
  return `${official.position} ${official.unit ?? ""}`
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("id-ID");
}

function isVillageHead(official: ChartOfficial) {
  const value = searchable(official);
  return (
    (value.includes("kepala desa") || value.includes("kades")) &&
    !value.includes("sekretaris")
  );
}

function isSecretary(official: ChartOfficial) {
  const value = searchable(official);
  return (
    value.includes("sekretaris desa") ||
    value.includes("sekdes") ||
    value.includes("carik")
  );
}

function isSecretariat(official: ChartOfficial) {
  const value = searchable(official);
  return (
    isSecretary(official) ||
    value.includes("sekretariat") ||
    value.includes("kaur") ||
    value.includes("kepala urusan") ||
    value.includes("staf")
  );
}

function isTechnical(official: ChartOfficial) {
  const value = searchable(official);
  return (
    value.includes("pelaksana teknis") ||
    value.includes("kasi") ||
    value.includes("kepala seksi") ||
    value.includes("seksi pemerintahan") ||
    value.includes("seksi kesejahteraan") ||
    value.includes("seksi pelayanan")
  );
}

function isTerritorial(official: ChartOfficial) {
  const value = searchable(official);
  return (
    value.includes("pelaksana kewilayahan") ||
    value.includes("kamituwo") ||
    value.includes("kadus") ||
    value.includes("kepala dusun")
  );
}

function buildGroups(officials: ChartOfficial[], villageHead?: ChartOfficial) {
  const remaining = officials.filter(
    (official) =>
      !villageHead || officialKey(official) !== officialKey(villageHead),
  );
  const byId = new Map(
    officials
      .filter(
        (official): official is ChartOfficial & { id: number } =>
          typeof official.id === "number",
      )
      .map((official) => [official.id, official]),
  );
  const directBranchUnderHead = (official: ChartOfficial) => {
    if (typeof villageHead?.id !== "number") return undefined;

    let current = official;
    const visited = new Set<number>();

    while (typeof current.parent_id === "number") {
      if (current.parent_id === villageHead.id) return current;
      if (visited.has(current.parent_id)) return undefined;
      visited.add(current.parent_id);

      const parent = byId.get(current.parent_id);
      if (!parent) return undefined;
      current = parent;
    }

    return undefined;
  };
  const consumed = new Set<string>();
  const secretary =
    remaining.find(
      (official) =>
        isSecretary(official) &&
        typeof villageHead?.id === "number" &&
        official.parent_id === villageHead.id,
    ) ?? remaining.find(isSecretary);
  const secretaryKey = secretary ? officialKey(secretary) : undefined;
  if (secretaryKey) consumed.add(secretaryKey);

  const take = (
    predicate: (
      official: ChartOfficial,
      branch?: ChartOfficial,
    ) => boolean,
  ) =>
    ordered(
      remaining.filter((official) => {
        const key = officialKey(official);
        if (consumed.has(key)) return false;
        const branch = directBranchUnderHead(official);
        if (!predicate(official, branch)) return false;
        consumed.add(key);
        return true;
      }),
    );

  const secretariat = take((official, branch) =>
    secretaryKey
      ? branch
        ? officialKey(branch) === secretaryKey
        : isSecretariat(official)
      : isSecretariat(official),
  );
  const technical = take((official, branch) =>
    branch ? isTechnical(branch) : isTechnical(official),
  );
  const territorial = take((official, branch) =>
    branch ? isTerritorial(branch) : isTerritorial(official),
  );
  const supporting = take(() => true);

  return [
    {
      key: "secretariat",
      label: "Sekretariat Desa",
      leader: secretary,
      members: secretariat,
    },
    {
      key: "technical",
      label: "Pelaksana Teknis",
      members: technical,
    },
    {
      key: "territorial",
      label: "Pelaksana Kewilayahan",
      members: territorial,
    },
    ...(supporting.length
      ? [
          {
            key: "supporting",
            label: "Perangkat Pendukung",
            members: supporting,
          },
        ]
      : []),
  ].filter((group) => group.leader || group.members.length) satisfies OfficialGroup[];
}

function OfficialCard({
  person,
  primary = false,
}: {
  person: ChartOfficial;
  primary?: boolean;
}) {
  return (
    <article className={`org-person${primary ? " org-person-primary" : ""}`}>
      <div className="org-person-photo" aria-hidden="true">
        {person.media?.url ? (
          <Image
            alt=""
            className="image-cover"
            fill
            sizes={primary ? "112px" : "76px"}
            src={person.media.url}
          />
        ) : (
          initials(person.name)
        )}
      </div>
      <div className="org-person-copy">
        <p>{person.position}</p>
        <h3>{person.name}</h3>
        {person.unit ? <small>{person.unit}</small> : null}
      </div>
    </article>
  );
}

function OrganizationGroup({ group }: { group: OfficialGroup }) {
  return (
    <section className={`org-group org-group-${group.key}`}>
      <header className="org-group-heading">
        <span aria-hidden="true" />
        <h2>{group.label}</h2>
      </header>
      {group.leader ? (
        <div className="org-group-leader">
          <OfficialCard person={group.leader} />
        </div>
      ) : null}
      {group.members.length ? (
        <div
          className={`org-group-members${group.leader ? " has-leader" : ""}`}
        >
          {group.members.map((person) => (
            <OfficialCard key={officialKey(person)} person={person} />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export function OrganizationChart({ officials }: { officials: Official[] }) {
  const normalized = flattenOfficials(officials);
  const villageHead =
    normalized.find(isVillageHead) ??
    normalized.find((official) => official.level === 0) ??
    normalized[0];
  const groups = buildGroups(normalized, villageHead);

  if (!villageHead) {
    return (
      <div className="notice">
        <strong>Struktur aparatur belum tersedia.</strong>
      </div>
    );
  }

  return (
    <section
      aria-label="Struktur organisasi Pemerintah Desa Sumberarum"
      className="org-chart"
    >
      <div className="org-root">
        <OfficialCard person={villageHead} primary />
      </div>
      {groups.length ? (
        <div className="org-branches">
          {groups.map((group) => (
            <OrganizationGroup group={group} key={group.key} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
