import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { getErrorMessage } from "@/services/helpers/global.helper";
import type { AdminUser, UserRole, UserStatus } from "@/data/admin/users";

export interface UsersFilters {
  search: string;
  role: string;
  status: string;
  registrationDate: string;
}

export interface UserAnalyticsSummary {
  total_users: number;
  active_users: number;
  new_users_this_month: number;
  total_admins: number;
  total_superusers: number;
}

export interface UsersState {
  list: AdminUser[];
  filters: UsersFilters;
  page: number;
  pageSize: number;
  analyticsSummary: UserAnalyticsSummary | null;
  isLoading: boolean;
  error: string | null;
}

export const emptyUsersFilters: UsersFilters = {
  search: "",
  role: "all",
  status: "all",
  registrationDate: "",
};

const initialState: UsersState = {
  list: [],
  filters: emptyUsersFilters,
  page: 1,
  pageSize: 8,
  analyticsSummary: null,
  isLoading: false,
  error: null,
};

interface AddUserPayload {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  registrationDate: string;
}

function mapRoleLabel(role: unknown): UserRole {
  const val = String(role ?? "").toUpperCase();
  if (val === "SUPER_USER" || val === "ADMIN" || val === "REACT_ADMIN") return "Admin";
  if (val === "MANAGER") return "Manager";
  if (val === "ANALYST") return "Analyst";
  return "User";
}

export const fetchUsersAnalytics = createAsyncThunk<
  { list?: AdminUser[]; analytics?: UserAnalyticsSummary },
  void,
  { rejectValue: string }
>(
  "users/fetchUsersAnalytics",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get(endpoints.admin.analyticsUsers);
      const data = response.data;
      const rawAnalytics = data?.analytics || data;
      const analytics: UserAnalyticsSummary | null = rawAnalytics
        ? {
            total_users: Number(rawAnalytics.total_users ?? 0),
            active_users: Number(rawAnalytics.active_users ?? 0),
            new_users_this_month: Number(rawAnalytics.new_users_this_month ?? 0),
            total_admins: Number(rawAnalytics.total_admins ?? 0),
            total_superusers: Number(rawAnalytics.total_superusers ?? 0),
          }
        : null;

      const rawList = Array.isArray(data)
        ? data
        : data?.users || data?.results || data?.recent_users || data?.user_list;
      let list: AdminUser[] | undefined = undefined;
      if (Array.isArray(rawList)) {
        list = rawList.map((item: Record<string, unknown>, idx: number) => ({
          id: Number(item.id ?? idx + 1),
          name: String(item.name || item.username || `User #${item.id ?? idx + 1}`),
          email: String(item.email || "—"),
          role: mapRoleLabel(item.role),
          status:
            item.status === "Suspended" || item.is_active === false
              ? "Suspended"
              : "Active",
          registrationDate: String(item.date_joined || item.created_at || "Recent"),
          lastActivity: String(item.last_login || item.last_activity || "Recently"),
        }));
      }

      return { list, analytics: analytics ?? undefined };
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  },
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    applyUsersFilters: (state, action: PayloadAction<UsersFilters>) => {
      state.filters = action.payload;
      state.page = 1;
    },

    resetUsersFilters: (state) => {
      state.filters = emptyUsersFilters;
      state.page = 1;
    },

    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    addUser: (state, action: PayloadAction<AddUserPayload>) => {
      const nextId = state.list.reduce((max, user) => Math.max(max, user.id), 0) + 1;
      state.list.unshift({ id: nextId, lastActivity: "Just now", ...action.payload });
      state.page = 1;
    },

    updateUser: (state, action: PayloadAction<AddUserPayload & { id: number }>) => {
      const user = state.list.find((item) => item.id === action.payload.id);
      if (!user) return;

      user.name = action.payload.name;
      user.email = action.payload.email;
      user.role = action.payload.role;
      user.status = action.payload.status;
      user.registrationDate = action.payload.registrationDate;
    },

    deleteUsers: (state, action: PayloadAction<number[]>) => {
      state.list = state.list.filter((user) => !action.payload.includes(user.id));
    },

    suspendUsers: (state, action: PayloadAction<number[]>) => {
      state.list.forEach((user) => {
        if (action.payload.includes(user.id)) user.status = "Suspended";
      });
    },

    activateUsers: (state, action: PayloadAction<number[]>) => {
      state.list.forEach((user) => {
        if (action.payload.includes(user.id)) user.status = "Active";
      });
    },

    changeRole: (state, action: PayloadAction<{ ids: number[]; role: UserRole }>) => {
      state.list.forEach((user) => {
        if (action.payload.ids.includes(user.id)) user.role = action.payload.role;
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsersAnalytics.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchUsersAnalytics.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      if (action.payload.list) {
        state.list = action.payload.list;
      }
      if (action.payload.analytics) {
        state.analyticsSummary = action.payload.analytics;
      }
    });
    builder.addCase(fetchUsersAnalytics.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload ?? "Unable to load users analytics.";
    });
  },
});

export const {
  applyUsersFilters,
  resetUsersFilters,
  setPage,
  addUser,
  updateUser,
  deleteUsers,
  suspendUsers,
  activateUsers,
  changeRole,
} = usersSlice.actions;

export default usersSlice.reducer;
