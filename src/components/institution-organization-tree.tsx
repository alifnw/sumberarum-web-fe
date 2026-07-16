import Image from "next/image";
import type { Institution } from "@/lib/types";
import { initials } from "@/lib/utils";

type InstitutionMember = NonNullable<Institution["members"]>[number];

function memberKey(member: InstitutionMember) {
  return typeof member.id === "number"
    ? `id:${member.id}`
    : `${member.position}:${member.name}`.toLocaleLowerCase("id-ID");
}

function ordered(members: InstitutionMember[]) {
  return members
    .map((member, index) => ({ member, index }))
    .sort(
      (left, right) =>
        (left.member.sort_order ?? left.index) -
        (right.member.sort_order ?? right.index),
    )
    .map(({ member }) => member);
}

function isChair(member: InstitutionMember) {
  const role = member.position.toLocaleLowerCase("id-ID");
  return role.includes("ketua") && !role.includes("wakil");
}

function MemberCard({
  member,
  primary = false,
}: {
  member: InstitutionMember;
  primary?: boolean;
}) {
  return (
    <article
      className={`institution-tree-person${primary ? " institution-tree-person-primary" : ""}`}
    >
      <div className="institution-tree-photo" aria-hidden="true">
        {member.media?.url ? (
          <Image
            alt=""
            className="image-cover"
            fill
            sizes={primary ? "104px" : "72px"}
            src={member.media.url}
          />
        ) : (
          initials(member.name)
        )}
      </div>
      <div>
        <p>{member.position}</p>
        <h3>{member.name}</h3>
        {member.division ? <small>{member.division}</small> : null}
      </div>
    </article>
  );
}

function TreeNode({
  childrenByParent,
  member,
  trail,
}: {
  childrenByParent: Map<string, InstitutionMember[]>;
  member: InstitutionMember;
  trail: Set<string>;
}) {
  const key = memberKey(member);
  const children = childrenByParent.get(key) ?? [];
  const safeChildren = children.filter((child) => !trail.has(memberKey(child)));

  return (
    <li className="institution-tree-node">
      <MemberCard member={member} primary={trail.size === 0} />
      {safeChildren.length ? (
        <ul className="institution-tree-children">
          {safeChildren.map((child) => (
            <TreeNode
              childrenByParent={childrenByParent}
              key={memberKey(child)}
              member={child}
              trail={new Set([...trail, key])}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/**
 * BPD has a formal officer hierarchy, unlike a generic roster. The parent
 * relation comes from the CMS. Legacy records with no parent stay readable by
 * falling back to the Ketua as their parent until they are edited in admin.
 */
export function InstitutionOrganizationTree({
  members,
  label,
}: {
  members: InstitutionMember[];
  label: string;
}) {
  const entries = ordered(members);
  const root = entries.find(isChair) ?? entries.find((member) => !member.parent_id) ?? entries[0];

  if (!root) return null;

  const byId = new Map(
    entries
      .filter(
        (member): member is InstitutionMember & { id: number } =>
          typeof member.id === "number",
      )
      .map((member) => [member.id, member]),
  );
  const childrenByParent = new Map<string, InstitutionMember[]>();

  entries
    .filter((member) => memberKey(member) !== memberKey(root))
    .forEach((member) => {
      const explicitParent =
        typeof member.parent_id === "number"
          ? byId.get(member.parent_id)
          : undefined;
      const parent =
        explicitParent && memberKey(explicitParent) !== memberKey(member)
          ? explicitParent
          : root;
      const parentKey = memberKey(parent);
      childrenByParent.set(parentKey, [
        ...(childrenByParent.get(parentKey) ?? []),
        member,
      ]);
    });

  childrenByParent.forEach((children, key) => {
    childrenByParent.set(key, ordered(children));
  });

  return (
    <section aria-label={`Struktur organisasi ${label}`} className="institution-tree">
      <ul className="institution-tree-root">
        <TreeNode
          childrenByParent={childrenByParent}
          member={root}
          trail={new Set()}
        />
      </ul>
    </section>
  );
}
