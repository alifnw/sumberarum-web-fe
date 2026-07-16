import Image from "next/image";
import { Icon } from "@/components/icon";
import type { Official } from "@/lib/types";
import { initials } from "@/lib/utils";

type HierarchyOfficial = Omit<Official, "children"> & {
  children: HierarchyOfficial[];
};

function ordered<T extends Official>(officials: T[]) {
  return officials
    .map((official, index) => ({ official, index }))
    .sort(
      (left, right) =>
        (left.official.sort_order ?? left.index) -
        (right.official.sort_order ?? right.index),
    )
    .map(({ official }) => official);
}

function normalizeNested(officials: Official[]): HierarchyOfficial[] {
  return ordered(officials).map((official) => ({
    ...official,
    children: normalizeNested(official.children ?? []),
  }));
}

function normalizeFlat(officials: Official[]): HierarchyOfficial[] {
  const nodes = ordered(officials).map((official) => ({
    ...official,
    children: [] as HierarchyOfficial[],
  }));
  const byId = new Map(
    nodes
      .filter(
        (official): official is HierarchyOfficial & { id: number } =>
          typeof official.id === "number",
      )
      .map((official) => [official.id, official]),
  );
  const roots: HierarchyOfficial[] = [];
  const createsCycle = (
    official: HierarchyOfficial,
    parent: HierarchyOfficial,
  ) => {
    const seen = new Set<number>();
    if (typeof official.id === "number") seen.add(official.id);
    let current: HierarchyOfficial | undefined = parent;

    while (current) {
      if (typeof current.id !== "number") return false;
      if (seen.has(current.id)) return true;
      seen.add(current.id);
      current =
        typeof current.parent_id === "number"
          ? byId.get(current.parent_id)
          : undefined;
    }
    return false;
  };

  nodes.forEach((official) => {
    const parent =
      typeof official.parent_id === "number"
        ? byId.get(official.parent_id)
        : undefined;
    if (parent && parent !== official && !createsCycle(official, parent)) {
      parent.children.push(official);
    } else {
      roots.push(official);
    }
  });

  const sortChildren = (node: HierarchyOfficial): HierarchyOfficial => ({
    ...node,
    children: ordered(node.children).map(sortChildren),
  });

  return ordered(roots).map(sortChildren);
}

function normalizeHierarchy(officials: Official[]): HierarchyOfficial[] {
  const apiReturnedTree = officials.some((official) =>
    Array.isArray(official.children),
  );
  return apiReturnedTree
    ? normalizeNested(officials)
    : normalizeFlat(officials);
}

function OrgNode({
  person,
  primary = false,
}: {
  person: HierarchyOfficial;
  primary?: boolean;
}) {
  return (
    <article className={`org-node${primary ? " primary" : ""}`}>
      <div className="org-node-photo" aria-hidden="true">
        {person.media?.url ? (
          <Image
            alt=""
            className="image-cover"
            fill
            sizes="64px"
            src={person.media.url}
          />
        ) : (
          initials(person.name)
        )}
      </div>
      <span>{person.position}</span>
      <strong>{person.name}</strong>
      {person.unit ? <small>{person.unit}</small> : null}
    </article>
  );
}

function HierarchyBranch({
  person,
  depth,
}: {
  person: HierarchyOfficial;
  depth: number;
}) {
  const key = person.id ?? `${person.position}-${person.name}`;

  return (
    <li className="org-hierarchy-branch">
      <OrgNode person={person} primary={depth === 0} />
      {person.children.length ? (
        <ul className="org-hierarchy-children">
          {person.children.map((child, index) => (
            <HierarchyBranch
              depth={depth + 1}
              key={`${key}-${child.id ?? `${child.position}-${child.name}`}-${index}`}
              person={child}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function OrganizationChart({
  officials,
  bpdMembers,
  bpdTerm,
}: {
  officials: Official[];
  bpdMembers: Array<{ name: string; position: string }>;
  bpdTerm?: string;
}) {
  const hierarchy = normalizeHierarchy(officials);

  return (
    <div className="org-layout">
      <section
        aria-label="Struktur organisasi Pemerintah Desa Sumberarum"
        className="org-hierarchy"
      >
        {hierarchy.length ? (
          <ul className="org-hierarchy-roots">
            {hierarchy.map((official, index) => (
              <HierarchyBranch
                depth={0}
                key={
                  official.id ??
                  `${official.position}-${official.name}-${index}`
                }
                person={official}
              />
            ))}
          </ul>
        ) : (
          <div className="notice">
            <strong>Struktur aparatur belum tersedia</strong>
            <p>Tambahkan hubungan atasan dan urutan aparatur melalui CMS.</p>
          </div>
        )}
      </section>

      <aside className="bpd-panel">
        <div
          className="icon-box"
          style={{ color: "var(--blue)", background: "#e2eafa" }}
        >
          <Icon name="shield" />
        </div>
        <p className="eyebrow" style={{ color: "var(--blue)" }}>
          Mitra Pengawasan
        </p>
        <h2 className="title-md">Badan Permusyawaratan Desa</h2>
        <p className="card-copy" style={{ margin: "0.8rem 0 1rem" }}>
          BPD merupakan badan representasi dan pengawasan yang berdiri sejajar
          sebagai mitra Pemerintah Desa, bukan bawahan Kepala Desa. Masa
          keanggotaan {bpdTerm || "tercatat diperpanjang sampai 2027"}.
        </p>
        <ul className="plain-list">
          {bpdMembers.map((member) => (
            <li
              key={member.name}
              style={{ display: "flex", gap: ".6rem", alignItems: "center" }}
            >
              <Icon name="check" size={17} />
              <span>
                <strong>{member.position}</strong> — {member.name}
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
