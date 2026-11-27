"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import {
  PROFILE_ROLES,
  type ProfileData,
  type ProfileRole,
  type UserFeedbackRow,
} from "@/data/admin/profile";
import useHasMounted from "@/hooks/useHasMounted";
import { getFeedbackStatusLabel, getSentimentCounts } from "@/services/helpers/admin.helper";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import {
  extractFeedbackSentimentAndConfidence,
  formatDisplayDateTime,
} from "@/services/helpers/userDisplay.helper";
import {
  fetchAdminAnalytics,
  fetchCategories,
  fetchFeedbacks,
} from "@/store/slices/admin.slice";
import AccountActionsCard from "./AccountActionsCard";
import AccountStatusCard from "./AccountStatusCard";
import ActivityTimeline from "./ActivityTimeline";
import AdminNotesCard from "./AdminNotesCard";
import EditProfileModal from "./EditProfileModal";
import ProfileCard from "./ProfileCard";
import ProfileStatsCards, { type ProfileStatSummary } from "./ProfileStatsCards";
import RecentFeedback from "./RecentFeedback";
import SentimentBreakdown, { type MonthlyFeedbackPoint } from "./SentimentBreakdown";

interface MenuState {
  top: number;
  left: number;
}

const moreMenuWidth = 176;
const roleMenuWidth = 160;

export default function UserProfile() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const hasMounted = useHasMounted();
  const authUser = useAppSeletor((state) => state.auth.user);
  const analytics = useAppSeletor((state) => state.admin.analytics);
  const feedbacks = useAppSeletor((state) => state.admin.feedbacks);
  const categories = useAppSeletor((state) => state.admin.categories);

  const [remoteUser, setRemoteUser] = useState<Record<string, unknown> | null>(null);
  const [profileOverrides, setProfileOverrides] = useState<Partial<ProfileData>>({});
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [roleMenu, setRoleMenu] = useState<MenuState | null>(null);
  const [moreMenu, setMoreMenu] = useState<MenuState | null>(null);

  useEffect(() => {
    dispatch(fetchAdminAnalytics());
    dispatch(fetchFeedbacks());
    dispatch(fetchCategories());

    API.get(endpoints.auth.testAuth)
      .then((res) => {
        const u = res.data?.user ?? res.data?.data ?? res.data;
        if (u && typeof u === "object") {
          setRemoteUser(u as Record<string, unknown>);
        }
      })
      .catch(() => {});
  }, [dispatch]);

  const profile: ProfileData = useMemo(() => {
    const activeUser = hasMounted ? authUser : null;
    const rawName =
      profileOverrides.name ??
      (typeof remoteUser?.name === "string" && remoteUser.name.trim()) ??
      (typeof remoteUser?.username === "string" && remoteUser.username.trim()) ??
      activeUser?.name?.trim() ??
      activeUser?.username?.trim() ??
      "Admin User";
    const rawEmail =
      profileOverrides.email ??
      (typeof remoteUser?.email === "string" && remoteUser.email.trim()) ??
      activeUser?.email ??
      "admin@textsense.io";
    const rawId =
      (remoteUser?.id !== undefined ? String(remoteUser.id) : undefined) ??
      activeUser?.id ??
      "1";

    const roleString = String(
      remoteUser?.role ?? activeUser?.role ?? "SUPER_USER",
    ).toUpperCase();
    const mappedRole: ProfileRole =
      profileOverrides.role ??
      (roleString.includes("ADMIN") || roleString.includes("SUPER")
        ? "Admin"
        : "User");

    return {
      name: String(rawName),
      email: String(rawEmail),
      role: mappedRole,
      status: profileOverrides.status ?? "Active",
      userId: `#USR-${rawId}`,
      company: profileOverrides.company ?? "TEXTSENSE Workspace",
      registered:
        typeof remoteUser?.date_joined === "string"
          ? new Date(remoteUser.date_joined).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "Active Member",
      lastActive: "Online now",
      location: profileOverrides.location ?? "Workspace",
      plan: profileOverrides.plan ?? "Admin Console",
    };
  }, [hasMounted, authUser, remoteUser, profileOverrides]);

  const stats: ProfileStatSummary = useMemo(() => {
    const counts = getSentimentCounts(analytics);
    const total = analytics?.total_feedback ?? feedbacks.length;
    const analyzed = counts.positive + counts.neutral + counts.negative;
    const toPct = (n: number) => (analyzed > 0 ? Math.round((n / analyzed) * 100) : 0);

    return {
      total,
      positive: counts.positive,
      neutral: counts.neutral,
      negative: counts.negative,
      positivePct: toPct(counts.positive),
      neutralPct: toPct(counts.neutral),
      negativePct: toPct(counts.negative),
    };
  }, [analytics, feedbacks]);

  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
  }, []);

  const monthlyFeedback: MonthlyFeedbackPoint[] = useMemo(() => {
    if (nowMs === null) return [];
    const now = new Date(nowMs);
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      return {
        key: `${d.getFullYear()}-${d.getMonth()}`,
        month: d.toLocaleDateString("en-US", { month: "short" }),
        count: 0,
        highlighted: i === 5,
      };
    });

    feedbacks.forEach((fb) => {
      const d = new Date(fb.created_at);
      if (Number.isNaN(d.getTime())) return;
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const bucket = months.find((m) => m.key === key);
      if (bucket) bucket.count += 1;
    });

    const max = Math.max(1, ...months.map((m) => m.count));
    return months.map((m) => ({
      month: m.month,
      count: m.count,
      height: m.count === 0 ? 6 : Math.max(16, Math.round((m.count / max) * 100)),
      highlighted: m.highlighted,
    }));
  }, [feedbacks, nowMs]);

  const recentRows: UserFeedbackRow[] = useMemo(() => {
    const catMap = new Map(categories.map((c) => [c.id, c.name]));
    return feedbacks.slice(0, 8).map((fb) => {
      const extracted = extractFeedbackSentimentAndConfidence(fb);
      const sentimentLabel =
        extracted.sentiment === "Unknown" ? "Neutral" : extracted.sentiment;
      const catId = typeof fb.category === "number" ? fb.category : fb.category?.id;
      const categoryName =
        fb.category_name ||
        (typeof catId === "number" ? catMap.get(catId) : undefined) ||
        "General";

      return {
        id: fb.id,
        date: formatDisplayDateTime(fb.created_at),
        feedback: fb.text || fb.title,
        category: categoryName,
        categoryClasses: "bg-indigo-50 text-indigo-700",
        sentiment: sentimentLabel,
        sentimentClasses:
          sentimentLabel === "Positive"
            ? "bg-emerald-50 text-emerald-700"
            : sentimentLabel === "Negative"
              ? "bg-rose-50 text-rose-700"
              : "bg-amber-50 text-amber-700",
        sentimentDotClasses:
          sentimentLabel === "Positive"
            ? "bg-emerald-500"
            : sentimentLabel === "Negative"
              ? "bg-rose-500"
              : "bg-amber-400",
        status: getFeedbackStatusLabel(fb.status) as UserFeedbackRow["status"],
        statusClasses:
          fb.status === "REVIEWED"
            ? "bg-emerald-50 text-emerald-700"
            : fb.status === "NEEDS_ATTENTION"
              ? "bg-rose-50 text-rose-700"
              : "bg-amber-50 text-amber-700",
      };
    });
  }, [feedbacks, categories]);

  const positionMenu = (rect: DOMRect, width: number, height: number): MenuState => {
    const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
    const top =
      rect.bottom + 6 + height > window.innerHeight
        ? Math.max(8, rect.top - height - 6)
        : rect.bottom + 6;

    return { top, left };
  };

  const openRoleMenu = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setMoreMenu(null);
    setRoleMenu(positionMenu(event.currentTarget.getBoundingClientRect(), roleMenuWidth, 176));
  };

  const openMoreMenu = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setRoleMenu(null);
    setMoreMenu(
      positionMenu(event.currentTarget.getBoundingClientRect(), moreMenuWidth, 184),
    );
  };

  const handleRoleChange = (role: ProfileRole) => {
    setProfileOverrides((prev) => ({ ...prev, role }));
    setRoleMenu(null);
    toast.success(`Role display updated to ${role}`);
  };

  const handleSaveProfile = (next: ProfileData) => {
    setProfileOverrides(next);
    setEditOpen(false);
    toast.success("Profile updated");
  };

  const handleSuspend = () => {
    setMoreMenu(null);
    if (profile.status === "Suspended") return;
    if (!window.confirm(`Suspend ${profile.name}'s account?`)) return;

    setProfileOverrides((prev) => ({ ...prev, status: "Suspended" }));
    toast.success(`${profile.name}'s account suspended`);
  };

  const handleActivate = () => {
    setMoreMenu(null);
    if (profile.status === "Active") return;

    setProfileOverrides((prev) => ({ ...prev, status: "Active" }));
    toast.success(`${profile.name}'s account activated`);
  };

  const handleDelete = () => {
    setMoreMenu(null);
    if (!window.confirm(`Return to User Management?`)) return;
    router.push("/admin/users");
  };

  return (
    <>
      <Link
        href="/admin/dashboard"
        className="mb-6 inline-flex items-center text-sm font-semibold text-[#4338CA] transition hover:text-[#3730A3] sm:text-base">
        <i className="fa-solid fa-chevron-left mr-2 text-xs"></i>
        Back to overview
      </Link>

      <div className="flex flex-col xl:flex-row">
        <div className="min-w-0 xl:w-[66%] xl:pr-5">
          <ProfileCard
            profile={profile}
            onEdit={() => setEditOpen(true)}
            onChangeRole={openRoleMenu}
            onOpenMenu={openMoreMenu}
          />

          <ProfileStatsCards stats={stats} />

          <SentimentBreakdown stats={stats} monthlyFeedback={monthlyFeedback} />

          <RecentFeedback rows={recentRows} totalCount={feedbacks.length} />
        </div>

        <div className="min-w-0 xl:w-[34%] xl:pl-5">
          <AccountStatusCard profile={profile} />

          <AdminNotesCard />

          <AccountActionsCard
            status={profile.status}
            onEdit={() => setEditOpen(true)}
            onChangeRole={openRoleMenu}
            onSuspend={handleSuspend}
            onActivate={handleActivate}
            onDelete={handleDelete}
          />

          <ActivityTimeline />
        </div>
      </div>

      {roleMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setRoleMenu(null)}
            aria-hidden="true"></div>

          <div
            style={{ top: roleMenu.top, left: roleMenu.left }}
            className="ui-dropdown-enter fixed z-50 w-40 rounded-lg border border-[#E2E5EC] bg-white py-2 text-left shadow-lg">
            {PROFILE_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleChange(role)}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm text-[#334155] hover:bg-[#F8FAFC]">
                {role}
                {profile.role === role && (
                  <i className="fa-solid fa-check text-xs text-[#4338CA]"></i>
                )}
              </button>
            ))}
          </div>
        </>
      )}

      {moreMenu && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setMoreMenu(null)}
            aria-hidden="true"></div>

          <div
            style={{ top: moreMenu.top, left: moreMenu.left }}
            className="ui-dropdown-enter fixed z-50 w-44 rounded-lg border border-[#E2E5EC] bg-white py-2 text-left shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMoreMenu(null);
                setEditOpen(true);
              }}
              className="block w-full px-4 py-2 text-left text-sm text-[#334155] hover:bg-[#F8FAFC]">
              <i className="fa-regular fa-pen-to-square mr-2"></i>
              Edit Profile
            </button>

            <button
              type="button"
              onClick={(event) => {
                setMoreMenu(null);
                openRoleMenu(event);
              }}
              className="block w-full px-4 py-2 text-left text-sm text-[#334155] hover:bg-[#F8FAFC]">
              <i className="fa-solid fa-user-shield mr-2"></i>
              Change Role
            </button>

            {profile.status === "Active" ? (
              <button
                type="button"
                onClick={handleSuspend}
                className="block w-full px-4 py-2 text-left text-sm text-[#B45309] hover:bg-[#FEF3C7]">
                <i className="fa-solid fa-ban mr-2"></i>
                Suspend Account
              </button>
            ) : (
              <button
                type="button"
                onClick={handleActivate}
                className="block w-full px-4 py-2 text-left text-sm text-[#15803D] hover:bg-[#ECFDF3]">
                <i className="fa-regular fa-circle-check mr-2"></i>
                Activate Account
              </button>
            )}

            <button
              type="button"
              onClick={handleDelete}
              className="block w-full px-4 py-2 text-left text-sm text-[#DC2626] hover:bg-[#FEF2F2]">
              <i className="fa-solid fa-users mr-2"></i>
              Manage Users
            </button>
          </div>
        </>
      )}

      {editOpen && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSave={handleSaveProfile}
        />
      )}
    </>
  );
}
