import type { IconType } from "react-icons";
import {
  GoGitMerge,
  GoGitPullRequest,
  GoGitPullRequestClosed,
  GoGitPullRequestDraft,
} from "react-icons/go";
import styles from "./MergeRequestList.module.scss";

type MergeRequestStatus = "merged" | "open" | "draft" | "closed";

interface MergeRequest {
  id: number;
  title: string;
  status: MergeRequestStatus;
  /** Defaults to gitlab-org/gitlab. */
  project?: string;
}

interface MergeRequestListProps {
  items: MergeRequest[];
}

// Colors follow GitLab's status conventions (merged blue, open green, closed red, draft gray).
// The "info" scheme is gray in this theme, so merged uses the blue scale directly; the "weak"
// on-background tokens are the saturated mid-tones in both light and dark mode.
const STATUS: Record<MergeRequestStatus, { icon: IconType; label: string; color: string }> = {
  merged: { icon: GoGitMerge, label: "Merged", color: "var(--scheme-blue-600)" },
  open: { icon: GoGitPullRequest, label: "Open", color: "var(--success-on-background-weak)" },
  draft: {
    icon: GoGitPullRequestDraft,
    label: "Draft",
    color: "var(--neutral-on-background-weak)",
  },
  closed: {
    icon: GoGitPullRequestClosed,
    label: "Closed",
    color: "var(--danger-on-background-weak)",
  },
};

export function MergeRequestList({ items }: MergeRequestListProps) {
  if (!items?.length) return null;
  return (
    <ul className={styles.list}>
      {items.map(({ id, title, status, project = "gitlab-org/gitlab" }) => {
        const { icon: Icon, label, color } = STATUS[status];
        return (
          <li key={`${project}!${id}`} className={styles.item}>
            <Icon
              className={styles.icon}
              style={{ color }}
              role="img"
              aria-label={label}
              title={label}
            />
            <span>
              <a
                href={`https://gitlab.com/${project}/-/merge_requests/${id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                !{id}
              </a>{" "}
              {title}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
