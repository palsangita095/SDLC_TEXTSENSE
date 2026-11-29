"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { PageTransition } from "@/components/common/MotionPrimitives";
import { signalSources, type FeedbackSignal } from "@/data/dashboard";
import useHasMounted from "@/hooks/useHasMounted";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { useAppDispatch, useAppSeletor } from "@/services/helpers/redux";
import {
  analyzeFeedbackSentiment,
  extractFeedbackSentimentAndConfidence,
  formatDisplayDate,
  formatDisplayDateTime,
  formatDisplayTime,
  normalizeFeedbackStatus,
} from "@/services/helpers/userDisplay.helper";
import { logoutUser } from "@/store/slices/auth.slice";
import type { CategoryRecord, FeedbackRecord } from "@/type/type/admin.type";
import DashboardFooter from "./DashboardFooter";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";
import {
  DashboardContext,
  type DashboardContextValue,
  type DashboardUserProfile,
  type NewFeedbackSignal,
  type UserFeedbackHistoryItem,
  type UserFeedbackSummary,
  type UserNotificationRecord,
} from "./dashboard-context";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const hasMounted = useHasMounted();
  const authUser = useAppSeletor((state) => state.auth.user);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const [rawFeedbacks, setRawFeedbacks] = useState<FeedbackRecord[]>([]);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [analysesById, setAnalysesById] = useState<
    Record<
      number,
      {
        sentiment: "Positive" | "Neutral" | "Negative" | "Unknown";
        confidence: string;
        confidenceValue: number | null;
        keywords: string[];
      }
    >
  >({});
  const [remoteSummary, setRemoteSummary] = useState<Record<string, unknown> | null>(null);
  const [isLoadingFeedbacks, setIsLoadingFeedbacks] = useState(true);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const [notifications, setNotifications] = useState<UserNotificationRecord[]>([]);
  const [isLoadingNotifications, setIsLoadingNotifications] = useState(true);
  const [notificationsError, setNotificationsError] = useState<string | null>(null);

  const [remoteUser, setRemoteUser] = useState<Record<string, unknown> | null>(null);

  const fetchNotificationsData = useCallback(async () => {
    setIsLoadingNotifications(true);
    setNotificationsError(null);
    try {
      const res = await API.get(endpoints.notifications.list);
      const list = Array.isArray(res.data)
        ? res.data
        : res.data?.notifications || res.data?.results || [];
      if (Array.isArray(list)) {
        setNotifications(
          list.map((item: Record<string, unknown>) => ({
            id: String(item.id ?? ""),
            title: String(item.title || item.subject || "Notification"),
            message: String(item.message || item.text || ""),
            createdAt: String(item.created_at || new Date().toISOString()),
            isRead: Boolean(item.read_status ?? item.is_read ?? item.read),
            isImportant: Boolean(item.is_important),
            isArchived: Boolean(item.is_archived ?? item.archived),
            isCritical: Boolean(item.is_critical),
          })),
        );
      } else {
        setNotifications([]);
      }
    } catch (error) {
      setNotificationsError(getErrorMessage(error));
    } finally {
      setIsLoadingNotifications(false);
    }
  }, []);

  const refreshDashboard = useCallback(async () => {
    setIsLoadingFeedbacks(true);
    setFeedbackError(null);

    const [myRes, summaryRes, catRes] = await Promise.allSettled([
      API.get(endpoints.feedback.my),
      API.get(endpoints.feedback.mySummary),
      API.get(endpoints.admin.categories),
    ]);

    if (catRes.status === "fulfilled") {
      const cData = catRes.value.data;
      const cats = Array.isArray(cData) ? cData : cData?.categories || [];
      if (Array.isArray(cats)) {
        setCategories(cats);
      }
    }

    if (summaryRes.status === "fulfilled") {
      const sData = summaryRes.value.data;
      setRemoteSummary((sData?.summary ?? sData) as Record<string, unknown>);
    }

    if (myRes.status === "fulfilled") {
      const raw = myRes.value.data;
      const list = Array.isArray(raw)
        ? raw
        : raw?.feedback || raw?.feedbacks || raw?.results || [];
      if (Array.isArray(list)) {
        setRawFeedbacks(list);

        // Fetch text-analysis results for items missing inline sentiment
        const missingIds = list
          .filter((item: FeedbackRecord) => {
            const ext = extractFeedbackSentimentAndConfidence(item);
            return ext.sentiment === "Unknown";
          })
          .slice(0, 12)
          .map((item: FeedbackRecord) => item.id);

        if (missingIds.length > 0) {
          const analysisResults = await Promise.allSettled(
            missingIds.map((id: number) =>
              API.get(`${endpoints.textAnalysis.result}${id}/`),
            ),
          );
          const nextMap: typeof analysesById = {};
          analysisResults.forEach((result, idx) => {
            if (result.status === "fulfilled") {
              const payload = result.value.data?.data ?? result.value.data;
              nextMap[missingIds[idx]] = extractFeedbackSentimentAndConfidence(payload);
            }
          });
          if (Object.keys(nextMap).length > 0) {
            setAnalysesById((prev) => ({ ...prev, ...nextMap }));
          }
        }
      } else {
        setRawFeedbacks([]);
      }
    } else {
      setFeedbackError(getErrorMessage(myRes.reason));
    }

    setIsLoadingFeedbacks(false);
  }, []);

  useEffect(() => {
    void refreshDashboard();
    void fetchNotificationsData();

    API.get(endpoints.auth.testAuth)
      .then((res) => {
        const u = res.data?.user ?? res.data?.data ?? res.data;
        if (u && typeof u === "object") {
          setRemoteUser(u as Record<string, unknown>);
        }
      })
      .catch(() => {});
  }, [refreshDashboard, fetchNotificationsData]);

  const categoryMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat.name])),
    [categories],
  );

  const myFeedbacks = useMemo<UserFeedbackHistoryItem[]>(() => {
    return rawFeedbacks.map((item) => {
      const inline = extractFeedbackSentimentAndConfidence(item);
      const cached = analysesById[item.id];
      const rawSentiment =
        inline.sentiment !== "Unknown"
          ? inline.sentiment
          : cached?.sentiment ?? "Unknown";
      const sentiment =
        rawSentiment !== "Unknown"
          ? rawSentiment
          : analyzeFeedbackSentiment(`${item.title ?? ""} ${item.text ?? ""}`);
      const confidenceValue =
        inline.confidenceValue !== null
          ? inline.confidenceValue
          : cached?.confidenceValue ?? null;
      const confidence =
        confidenceValue !== null
          ? `${confidenceValue}%`
          : inline.confidence !== "—"
            ? inline.confidence
            : cached?.confidence ?? "—";
      const keywords =
        inline.keywords.length > 0 ? inline.keywords : cached?.keywords ?? [];

      const rawCat = item.category;
      const catId =
        typeof rawCat === "number"
          ? rawCat
          : rawCat && typeof rawCat === "object"
            ? rawCat.id
            : undefined;
      const categoryName =
        item.category_name?.trim() ||
        (rawCat && typeof rawCat === "object" ? rawCat.name?.trim() : undefined) ||
        (catId !== undefined ? categoryMap.get(catId) : undefined) ||
        "General";

      return {
        id: item.id,
        title: item.title || "Feedback",
        text: item.text || "",
        categoryName,
        source: item.source || "website",
        sentiment,
        confidence,
        confidenceValue,
        keywords,
        date: formatDisplayDate(item.created_at),
        time: formatDisplayTime(item.created_at),
        dateTime: formatDisplayDateTime(item.created_at),
        status: normalizeFeedbackStatus(item.status),
        createdAt: item.created_at,
      };
    });
  }, [rawFeedbacks, analysesById, categoryMap]);

  const signals = useMemo<FeedbackSignal[]>(() => {
    return myFeedbacks.map((item) => {
      const sourceMeta =
        signalSources.find(
          (s) => s.source.toLowerCase() === item.source.toLowerCase(),
        ) ?? signalSources[0];
      const message = item.text || item.title;
      const displaySentiment =
        item.sentiment === "Unknown" ? "Neutral" : item.sentiment;

      return {
        id: item.id,
        source: item.categoryName || sourceMeta.source,
        icon: sourceMeta.icon,
        iconClasses: sourceMeta.iconClasses,
        time: item.dateTime,
        message,
        preview:
          message.length > 64 ? `${message.slice(0, 61).trimEnd()}...` : message,
        sentiment: displaySentiment,
        confidence: item.confidence,
        confidenceValue: item.confidenceValue ?? 0,
      };
    });
  }, [myFeedbacks]);

  const summary = useMemo<UserFeedbackSummary>(() => {
    const dist = (remoteSummary?.sentiment_distribution ?? {}) as Record<string, number>;
    const posFromList = myFeedbacks.filter((f) => f.sentiment === "Positive").length;
    const neuFromList = myFeedbacks.filter((f) => f.sentiment === "Neutral").length;
    const negFromList = myFeedbacks.filter((f) => f.sentiment === "Negative").length;

    const positive = Number(dist.Positive ?? dist.positive ?? posFromList);
    const neutral = Number(dist.Neutral ?? dist.neutral ?? neuFromList);
    const negative = Number(dist.Negative ?? dist.negative ?? negFromList);

    const total = Number(remoteSummary?.total_feedback ?? myFeedbacks.length);
    const pending = Number(
      remoteSummary?.pending_feedback ??
        myFeedbacks.filter((f) => f.status === "PENDING").length,
    );
    const reviewed = Number(
      remoteSummary?.reviewed_feedback ??
        myFeedbacks.filter((f) => f.status === "REVIEWED").length,
    );
    const needsAttention = Number(
      remoteSummary?.needs_attention_feedback ??
        myFeedbacks.filter((f) => f.status === "NEEDS_ATTENTION").length,
    );
    const analyzed = Number(
      remoteSummary?.total_analyzed ?? positive + neutral + negative,
    );

    return {
      total_feedback: total,
      pending_feedback: pending,
      reviewed_feedback: reviewed,
      needs_attention_feedback: needsAttention,
      total_analyzed: analyzed,
      positive,
      neutral,
      negative,
    };
  }, [remoteSummary, myFeedbacks]);

  const profile = useMemo<DashboardUserProfile>(() => {
    const activeUser = hasMounted ? authUser : null;
    const name =
      (typeof remoteUser?.name === "string" && remoteUser.name.trim()) ||
      activeUser?.name?.trim() ||
      (typeof remoteUser?.username === "string" && remoteUser.username.trim()) ||
      activeUser?.username?.trim() ||
      "User";
    const username =
      (typeof remoteUser?.username === "string" && remoteUser.username.trim()) ||
      activeUser?.username?.trim() ||
      name;
    const email =
      (typeof remoteUser?.email === "string" && remoteUser.email.trim()) ||
      activeUser?.email ||
      "";
    const id =
      (remoteUser?.id !== undefined ? String(remoteUser.id) : undefined) ||
      activeUser?.id ||
      "";
    const role = String(remoteUser?.role ?? activeUser?.role ?? "User");
    const joinedAt =
      typeof remoteUser?.date_joined === "string"
        ? formatDisplayDate(remoteUser.date_joined)
        : undefined;

    return { id, name, username, email, role, joinedAt };
  }, [hasMounted, authUser, remoteUser]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isArchived && !n.isRead).length,
    [notifications],
  );

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const closeNotifications = useCallback(() => setNotificationsOpen(false), []);

  const openNotifications = useCallback(() => {
    setSidebarOpen(false);
    setNotificationsOpen(true);
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    try {
      await API.patch(endpoints.notifications.readAll);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      toast.success("All notifications marked as read");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }, []);

  const markNotificationRead = useCallback(async (id: string) => {
    try {
      try {
        await API.patch(`${endpoints.notifications.details}${id}/read/`);
      } catch {
        await API.get(`${endpoints.notifications.details}${id}`);
      }
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
      toast.success("Notification marked as read");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }, []);

  const toggleNotificationReadLocal = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n)),
    );
  }, []);

  const deleteNotification = useCallback(async (id: string) => {
    try {
      await API.delete(`${endpoints.notifications.delete}${id}/delete/`);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
      toast.success("Notification deleted");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }, []);

  const addSignal = useCallback(
    (_input: NewFeedbackSignal) => {
      void refreshDashboard();
    },
    [refreshDashboard],
  );

  const logout = useCallback(async () => {
    setSidebarOpen(false);
    setNotificationsOpen(false);
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success("Logged out successfully");
    } catch {
      // Session cleared in logout reducer
    } finally {
      window.location.href = "/login";
    }
  }, [dispatch]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setSidebarOpen(false);
      setNotificationsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const contextValue = useMemo<DashboardContextValue>(
    () => ({
      query,
      setQuery,
      signals,
      myFeedbacks,
      rawFeedbacks,
      categories,
      summary,
      notifications,
      unreadCount,
      profile,
      isLoadingFeedbacks,
      feedbackError,
      isLoadingNotifications,
      notificationsError,
      refreshDashboard,
      refreshNotifications: fetchNotificationsData,
      markAllNotificationsRead,
      markNotificationRead,
      toggleNotificationReadLocal,
      deleteNotification,
      addSignal,
      openNotifications,
      logout,
    }),
    [
      query,
      signals,
      myFeedbacks,
      rawFeedbacks,
      categories,
      summary,
      notifications,
      unreadCount,
      profile,
      isLoadingFeedbacks,
      feedbackError,
      isLoadingNotifications,
      notificationsError,
      refreshDashboard,
      fetchNotificationsData,
      markAllNotificationsRead,
      markNotificationRead,
      toggleNotificationReadLocal,
      deleteNotification,
      addSignal,
      openNotifications,
      logout,
    ],
  );

  return (
    <DashboardContext.Provider value={contextValue}>
      <section className="admin-font min-h-screen bg-[#f7f8fc] text-slate-800">
        <div className="container-full flex min-h-screen w-full">
          <div
            id="overlay"
            onClick={closeSidebar}
            className={`fixed inset-0 z-40 bg-slate-950/60 transition-opacity md:hidden ${
              sidebarOpen ? "" : "hidden"
            }`}
            aria-hidden="true"></div>

          <DashboardSidebar open={sidebarOpen} onClose={closeSidebar} />

          <div className="min-w-0 flex-1">
            <DashboardTopbar
              onOpenSidebar={() => setSidebarOpen(true)}
              onOpenNotifications={openNotifications}
              notificationsOpen={notificationsOpen}
              onCloseNotifications={closeNotifications}
            />

            <PageTransition>{children}</PageTransition>

            {pathname !== "/dashboard/analytics" &&
              pathname !== "/dashboard/submit-feedback" &&
              pathname !== "/dashboard/feedback-history" &&
              pathname !== "/dashboard/notifications" && <DashboardFooter />}
          </div>
        </div>
      </section>
    </DashboardContext.Provider>
  );
}
