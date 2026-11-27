export const endpoints = {
  auth: {
    register: "/textsense/auth/register/",
    login: "/textsense/auth/login/",
    logout: "/textsense/auth/logout/",
    refresh: "/textsense/auth/refresh/",
    testAuth: "/textsense/auth/test-auth/",
    forgotPassword: "/textsense/auth/forgot-password/",
    verifyResetOtp: "/textsense/auth/verify-reset-otp/",
    resetPassword: "/textsense/auth/reset-password/",
  },
  admin: {
    analytics: "/textsense/admin/analytics/",
    analyticsUsers: "/textsense/admin/analytics/users/",
    analyticsFeedback: "/textsense/admin/analytics/feedback/",
    analyticsCategories: "/textsense/admin/analytics/categories/",
    analyticsKeywords: "/textsense/admin/analytics/keywords/",
    feedback: "/textsense/feedback/",
    feedbackCreate: "/textsense/feedback/create/",
    feedbackDetails: "/textsense/feedback/details/",
    categories: "/textsense/category/",
    categoryCreate: "/textsense/category/create/",
    categoryDetails: "/textsense/category/details/",
  },
  feedback: {
    list: "/textsense/feedback/",
    create: "/textsense/feedback/create/",
    details: "/textsense/feedback/details/",
    my: "/textsense/feedback/my/",
    mySummary: "/textsense/feedback/my/summary/",
  },
  textAnalysis: {
    predict: "/textsense/text-analysis/predict/",
    result: "/textsense/text-analysis/result/",
  },
  content: {
    articles: "/textsense/content/articles/",
  },
  notifications: {
    list: "/textsense/notifications/",
    readAll: "/textsense/notifications/read-all/",
    details: "/textsense/notifications/",
    delete: "/textsense/notifications/",
  },
  public: {
    contact: "/contact/",
    newsletter: "/newsletter/subscribe/",
  },
};
