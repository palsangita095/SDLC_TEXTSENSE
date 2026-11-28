import API from "@/api/axios/axiosInstance";
import { endpoints } from "@/api/endpoints/endPoints";
import { getErrorMessage } from "@/services/helpers/global.helper";
import { extractFeedbackSentimentAndConfidence } from "@/services/helpers/userDisplay.helper";
import {
  AdminAnalytics,
  AdminAnalyticsQuery,
  AdminAnalyticsResponse,
  AdminState,
  CategoryCreatePayload,
  CategoryCreateResponse,
  CategoryListResponse,
  CategoryRecord,
  CategoryUpdatePayload,
  FeedbackCreatePayload,
  FeedbackRecord,
  FeedbackUpdatePayload,
} from "@/type/type/admin.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

type FeedbackEnvelope = {
  feedback?: FeedbackRecord;
  data?: FeedbackRecord;
};

type FeedbackApiResponse = FeedbackRecord | FeedbackEnvelope;

type FeedbackListEnvelope = {
  feedbacks?: FeedbackRecord[];
  feedback?: FeedbackRecord[];
  results?: FeedbackRecord[];
};

type FeedbackAnalysisResponse = {
  data?: Record<string, unknown>;
  keywords?: string[];
  [key: string]: unknown;
};

function unwrapFeedbackList(
  payload: FeedbackRecord[] | FeedbackListEnvelope | null | undefined,
): FeedbackRecord[] | null {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return null;

  for (const key of ["feedbacks", "feedback", "results"] as const) {
    const value = payload[key];

    if (Array.isArray(value)) return value;
  }

  return null;
}

function unwrapFeedbackRecord(
  payload: FeedbackApiResponse | null | undefined,
): FeedbackRecord | null {
  if (!payload || typeof payload !== "object") return null;

  if ("id" in payload && typeof payload.id === "number") {
    return payload as FeedbackRecord;
  }

  const envelope = payload as FeedbackEnvelope;
  const candidate = envelope.feedback ?? envelope.data;

  if (candidate && typeof candidate.id === "number") {
    return candidate;
  }

  return null;
}

const initialState: AdminState = {
  analytics: null,
  isLoading: false,
  error: null,
  lastFetchedAt: null,
  feedbacks: [],
  feedbackAnalyses: {},
  categories: [],
  selectedFeedback: null,
  isFeedbackLoading: false,
  isFeedbackSubmitting: false,
  isFeedbackUpdating: false,
  isFeedbackDeleting: false,
  isFeedbackDetailLoading: false,
  isCategoriesLoading: false,
  isCategorySubmitting: false,
  isCategoryDeleting: false,
  feedbackError: null,
  feedbackDetailError: null,
  categoriesError: null,
  lastFeedbacksFetchedAt: null,
};

export const fetchAdminAnalytics = createAsyncThunk<
  AdminAnalytics,
  AdminAnalyticsQuery | undefined,
  { rejectValue: string }
>("admin/fetchAnalytics", async (params, { rejectWithValue }) => {
  try {
    const response = await API.get<AdminAnalyticsResponse>(endpoints.admin.analytics, {
      params: {
        ...(params?.date_from ? { date_from: params.date_from } : {}),
        ...(params?.date_to ? { date_to: params.date_to } : {}),
      },
    });

    if (!response.data?.analytics) {
      return rejectWithValue(
        response.data?.message || "The analytics response did not include any data.",
      );
    }

    return response.data.analytics;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchFeedbacks = createAsyncThunk<
  FeedbackRecord[],
  void,
  { rejectValue: string }
>("admin/fetchFeedbacks", async (_, { rejectWithValue }) => {
  try {
    const response = await API.get<FeedbackRecord[] | FeedbackListEnvelope>(
      endpoints.admin.feedback,
    );

    const feedbacks = unwrapFeedbackList(response.data);

    if (!feedbacks) {
      return rejectWithValue("The feedback response did not include a valid list.");
    }

    return feedbacks;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchFeedbackById = createAsyncThunk<
  FeedbackRecord,
  number,
  { rejectValue: string }
>("admin/fetchFeedbackById", async (id, { rejectWithValue }) => {
  try {
    const response = await API.get<FeedbackApiResponse>(
      `${endpoints.admin.feedbackDetails}${id}/`,
    );

    const feedback = unwrapFeedbackRecord(response.data);

    if (!feedback) {
      return rejectWithValue("The feedback details were not returned by the server.");
    }

    return feedback;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchFeedbackAnalysis = createAsyncThunk<
  Record<string, unknown>,
  number,
  { rejectValue: string }
>("admin/fetchFeedbackAnalysis", async (id, { rejectWithValue }) => {
  try {
    const response = await API.get<FeedbackAnalysisResponse>(
      `${endpoints.textAnalysis.result}${id}/`,
    );

    return (response.data?.data ?? response.data) as Record<string, unknown>;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const createFeedback = createAsyncThunk<
  FeedbackRecord,
  FeedbackCreatePayload,
  { rejectValue: string }
>("admin/createFeedback", async (payload, { rejectWithValue }) => {
  try {
    const response = await API.post<FeedbackApiResponse>(
      endpoints.admin.feedbackCreate,
      payload,
      { timeout: 60000 },
    );

    const feedback = unwrapFeedbackRecord(response.data);

    if (!feedback) {
      return rejectWithValue("The feedback was not returned by the server.");
    }

    return feedback;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const updateFeedbackStatus = createAsyncThunk<
  FeedbackRecord,
  { id: number; payload: FeedbackUpdatePayload },
  { rejectValue: string }
>("admin/updateFeedbackStatus", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const response = await API.patch<FeedbackApiResponse>(
      `${endpoints.admin.feedbackDetails}${id}/`,
      payload,
    );

    const feedback = unwrapFeedbackRecord(response.data);

    if (feedback) {
      return feedback;
    }

    // Some backend responses return { message, status } without the full record
    return {
      id,
      status: payload.status ?? "PENDING",
    } as FeedbackRecord;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deleteFeedback = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("admin/deleteFeedback", async (id, { rejectWithValue }) => {
  try {
    await API.delete(`${endpoints.admin.feedbackDetails}${id}/`);
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchCategories = createAsyncThunk<
  CategoryRecord[],
  void,
  { rejectValue: string }
>("admin/fetchCategories", async (_, { rejectWithValue }) => {
  try {
    const response = await API.get<CategoryListResponse>(endpoints.admin.categories);

    if (!Array.isArray(response.data?.categories)) {
      return rejectWithValue("The category response did not include a valid list.");
    }

    return response.data.categories;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const createCategory = createAsyncThunk<
  CategoryRecord,
  CategoryCreatePayload,
  { rejectValue: string }
>("admin/createCategory", async (payload, { rejectWithValue }) => {
  try {
    const response = await API.post<CategoryCreateResponse>(
      endpoints.admin.categoryCreate,
      payload,
    );

    if (!response.data?.category || typeof response.data.category.id !== "number") {
      return rejectWithValue("The category was not returned by the server.");
    }

    return response.data.category;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const updateCategory = createAsyncThunk<
  CategoryRecord,
  { id: number; payload: CategoryUpdatePayload },
  { rejectValue: string }
>("admin/updateCategory", async ({ id, payload }, { rejectWithValue }) => {
  try {
    let response;
    try {
      response = await API.patch<CategoryCreateResponse & { data?: CategoryRecord } & CategoryRecord>(
        `${endpoints.admin.categoryDetails}${id}/`,
        payload,
      );
    } catch {
      response = await API.put<CategoryCreateResponse & { data?: CategoryRecord } & CategoryRecord>(
        `${endpoints.admin.categoryDetails}${id}/`,
        payload,
      );
    }

    const raw = response.data as unknown as Record<string, unknown>;
    const candidate =
      (raw?.category as CategoryRecord | undefined) ??
      (raw?.data as CategoryRecord | undefined) ??
      (typeof raw?.id === "number" ? (raw as unknown as CategoryRecord) : undefined);

    if (!candidate || typeof candidate.id !== "number") {
      return {
        id,
        name: payload.name ?? "",
        description: payload.description ?? "",
        active: payload.active ?? true,
        created_at: new Date().toISOString(),
      } as CategoryRecord;
    }

    return candidate;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deleteCategory = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("admin/deleteCategory", async (id, { rejectWithValue }) => {
  try {
    await API.delete(`${endpoints.admin.categoryDetails}${id}/`);
    return id;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    clearAdminError: (state) => {
      state.error = null;
    },

    clearFeedbackError: (state) => {
      state.feedbackError = null;
    },

    clearCategoriesError: (state) => {
      state.categoriesError = null;
    },

    resetAdminAnalytics: (state) => {
      state.analytics = null;
      state.isLoading = false;
      state.error = null;
      state.lastFetchedAt = null;
    },

    resetAdminFeedbacks: (state) => {
      state.feedbacks = [];
      state.feedbackAnalyses = {};
      state.selectedFeedback = null;
      state.isFeedbackLoading = false;
      state.isFeedbackSubmitting = false;
      state.isFeedbackUpdating = false;
      state.isFeedbackDeleting = false;
      state.isFeedbackDetailLoading = false;
      state.feedbackError = null;
      state.feedbackDetailError = null;
      state.lastFeedbacksFetchedAt = null;
    },

    resetAdminCategories: (state) => {
      state.categories = [];
      state.isCategoriesLoading = false;
      state.isCategorySubmitting = false;
      state.isCategoryDeleting = false;
      state.categoriesError = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAdminAnalytics.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    builder.addCase(fetchAdminAnalytics.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.analytics = action.payload;
      state.lastFetchedAt = new Date().toISOString();
    });

    builder.addCase(fetchAdminAnalytics.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload ?? "Unable to load admin analytics. Please try again.";
    });

    builder.addCase(fetchFeedbacks.pending, (state) => {
      state.isFeedbackLoading = true;
      state.feedbackError = null;
    });

    builder.addCase(fetchFeedbacks.fulfilled, (state, action) => {
      state.isFeedbackLoading = false;
      state.feedbackError = null;
      state.feedbacks = action.payload;
      state.lastFeedbacksFetchedAt = new Date().toISOString();
    });

    builder.addCase(fetchFeedbacks.rejected, (state, action) => {
      state.isFeedbackLoading = false;
      state.feedbackError =
        action.payload ?? "Unable to load feedback. Please try again.";
    });

    builder.addCase(fetchFeedbackById.pending, (state) => {
      state.isFeedbackDetailLoading = true;
      state.feedbackDetailError = null;
    });

    builder.addCase(fetchFeedbackById.fulfilled, (state, action) => {
      state.isFeedbackDetailLoading = false;
      state.feedbackDetailError = null;
      state.selectedFeedback = action.payload;

      const index = state.feedbacks.findIndex(
        (feedback) => feedback.id === action.payload.id,
      );

      if (index !== -1) {
        state.feedbacks[index] = action.payload;
      }
    });

    builder.addCase(fetchFeedbackById.rejected, (state, action) => {
      state.isFeedbackDetailLoading = false;
      state.feedbackDetailError =
        action.payload ?? "Unable to load the feedback details. Please try again.";
    });

    builder.addCase(createFeedback.pending, (state) => {
      state.isFeedbackSubmitting = true;
      state.feedbackError = null;
    });

    builder.addCase(createFeedback.fulfilled, (state, action) => {
      state.isFeedbackSubmitting = false;
      state.feedbackError = null;

      if (!state.feedbacks.some((feedback) => feedback.id === action.payload.id)) {
        state.feedbacks.unshift(action.payload);
      }

      state.lastFeedbacksFetchedAt = new Date().toISOString();
    });

    builder.addCase(createFeedback.rejected, (state, action) => {
      state.isFeedbackSubmitting = false;
      state.feedbackError =
        action.payload ?? "Unable to create the feedback. Please try again.";
    });

    builder.addCase(fetchFeedbackAnalysis.fulfilled, (state, action) => {
      const id = action.meta.arg;
      const extracted = extractFeedbackSentimentAndConfidence(action.payload);
      state.feedbackAnalyses[id] = extracted;
    });

    builder.addCase(updateFeedbackStatus.pending, (state) => {
      state.isFeedbackUpdating = true;
      state.feedbackError = null;
    });

    builder.addCase(updateFeedbackStatus.fulfilled, (state, action) => {
      state.isFeedbackUpdating = false;
      state.feedbackError = null;

      const index = state.feedbacks.findIndex(
        (feedback) => feedback.id === action.payload.id,
      );

      if (index !== -1) {
        state.feedbacks[index] = {
          ...state.feedbacks[index],
          ...action.payload,
        };
      }

      if (state.selectedFeedback?.id === action.payload.id) {
        state.selectedFeedback = {
          ...state.selectedFeedback,
          ...action.payload,
        };
      }
    });

    builder.addCase(updateFeedbackStatus.rejected, (state, action) => {
      state.isFeedbackUpdating = false;
      state.feedbackError =
        action.payload ?? "Unable to update the feedback. Please try again.";
    });

    builder.addCase(deleteFeedback.pending, (state) => {
      state.isFeedbackDeleting = true;
      state.feedbackError = null;
    });

    builder.addCase(deleteFeedback.fulfilled, (state, action) => {
      state.isFeedbackDeleting = false;
      state.feedbackError = null;
      state.feedbacks = state.feedbacks.filter(
        (feedback) => feedback.id !== action.payload,
      );

      if (state.selectedFeedback?.id === action.payload) {
        state.selectedFeedback = null;
      }

      state.lastFeedbacksFetchedAt = new Date().toISOString();
    });

    builder.addCase(deleteFeedback.rejected, (state, action) => {
      state.isFeedbackDeleting = false;
      state.feedbackError =
        action.payload ?? "Unable to delete the feedback. Please try again.";
    });

    builder.addCase(fetchCategories.pending, (state) => {
      state.isCategoriesLoading = true;
      state.categoriesError = null;
    });

    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.isCategoriesLoading = false;
      state.categoriesError = null;
      state.categories = action.payload;
    });

    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.isCategoriesLoading = false;
      state.categoriesError =
        action.payload ?? "Unable to load categories. Please try again.";
    });

    builder.addCase(createCategory.pending, (state) => {
      state.isCategorySubmitting = true;
      state.categoriesError = null;
    });

    builder.addCase(createCategory.fulfilled, (state, action) => {
      state.isCategorySubmitting = false;
      state.categoriesError = null;

      if (!state.categories.some((category) => category.id === action.payload.id)) {
        state.categories.push(action.payload);
        state.categories.sort((first, second) => first.name.localeCompare(second.name));
      }
    });

    builder.addCase(createCategory.rejected, (state, action) => {
      state.isCategorySubmitting = false;
      state.categoriesError =
        action.payload ?? "Unable to create the category. Please try again.";
    });

    builder.addCase(updateCategory.pending, (state) => {
      state.isCategorySubmitting = true;
      state.categoriesError = null;
    });

    builder.addCase(updateCategory.fulfilled, (state, action) => {
      state.isCategorySubmitting = false;
      state.categoriesError = null;

      const index = state.categories.findIndex(
        (category) => category.id === action.payload.id,
      );

      if (index !== -1) {
        state.categories[index] = action.payload;
      } else {
        state.categories.push(action.payload);
      }

      state.categories.sort((first, second) =>
        first.name.localeCompare(second.name),
      );
    });

    builder.addCase(updateCategory.rejected, (state, action) => {
      state.isCategorySubmitting = false;
      state.categoriesError =
        action.payload ?? "Unable to update the category. Please try again.";
    });

    builder.addCase(deleteCategory.pending, (state) => {
      state.isCategoryDeleting = true;
      state.categoriesError = null;
    });

    builder.addCase(deleteCategory.fulfilled, (state, action) => {
      state.isCategoryDeleting = false;
      state.categoriesError = null;
      state.categories = state.categories.filter(
        (category) => category.id !== action.payload,
      );
    });

    builder.addCase(deleteCategory.rejected, (state, action) => {
      state.isCategoryDeleting = false;
      state.categoriesError =
        action.payload ?? "Unable to delete the category. Please try again.";
    });
  },
});

export const {
  clearAdminError,
  clearFeedbackError,
  clearCategoriesError,
  resetAdminAnalytics,
  resetAdminFeedbacks,
  resetAdminCategories,
} = adminSlice.actions;
export default adminSlice.reducer;
