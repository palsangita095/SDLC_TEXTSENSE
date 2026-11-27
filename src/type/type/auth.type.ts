export type RegisterFormValues = {
     name: string;
    email: string;
    phone: string;
    password: string;
    confirm_password: string;
    terms: boolean;
};

export type LoginFormValues = {
    email_or_phone: string;
    password: string;
};

export type ForgotPasswordFormValues = {
    email: string;
};

export type SetPasswordFormValues = {
    email: string;
    password: string;
    confirmPassword: string;
};

export type VerificationFormValues = {
    otp: string;
};

export type VerifyResetOtpPayload = {
    email: string;
    otp: string;
};

export type ResetPasswordPayload = {
    password: string;
    confirm_password: string;
    token?: string;
    uid?: string;
    uidb64?: string;
    email?: string;
    otp?: string;
};

export type User = {
    id: string;
    username?: string;
    name: string;
    email: string;
    phone: string;
    role?: string;
}

export type AuthState = {
    user: User | null;
    isLoading: boolean;
    error: string | null;
    success: boolean;
}

export type AuthToken = {
    access?: string;
    refresh?: string;
};

export type AuthResponse = {
    status?: boolean;
    success?: boolean;
    message: string;
    user?: {
        id?: string;
        name?: string;
        email?: string;
        role?: string;
    };
    token?: AuthToken | string;
    access?: string;
    refresh?: string;
    access_token?: string;
    refresh_token?: string;
    tokens?: AuthToken;
};
