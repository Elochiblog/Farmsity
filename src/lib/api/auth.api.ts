import type {
  BusinessDetailsValues,
  FarmerApplicationValues,
  HomeDetailsValues,
} from '@/lib/validations/signup.schema';
import type { AccountType, BusinessPlanId, SessionUser } from '@/types/auth.types';
import { api } from './client';

/*
 * Auth endpoints (farmsity-api /v1/auth). Successful sign-up, sign-in and reset calls set the
 * httpOnly session cookie (fs-session) and the role cookie (fs-role) that src/proxy.ts reads.
 *
 * Error codes worth branching on (ApiError.code):
 *   EMAIL_TAKEN · INVALID_CREDENTIALS · LOGIN_LOCKED · LINK_INVALID · EMAIL_COOLDOWN
 *   WRONG_PASSWORD · SAME_PASSWORD · VALIDATION_FAILED (see ApiError.fieldErrors)
 */

type AuthResult = { user: SessionUser };

export interface BuyerSignupBody {
  email: string;
  password: string;
  phone: string;
  firstName: string;
  lastName: string;
  accountType: AccountType;
  home?: Pick<HomeDetailsValues, 'address' | 'householdSize' | 'deliveryDay'>;
  business?: Omit<BusinessDetailsValues, 'tin'> & { tin?: string };
  plan?: BusinessPlanId;
}

export interface FarmerSignupBody {
  email: string;
  password: string;
  phone: string;
  fullName: string;
  farm: FarmerApplicationValues;
}

export const authApi = {
  /** Sign-up step 1: is this email free? (Tells people early that they already have an account.) */
  emailAvailable: (email: string) =>
    api<{ available: boolean }>('/auth/email/available', { method: 'POST', json: { email } }),

  signupBuyer: (body: BuyerSignupBody) =>
    api<AuthResult>('/auth/signup/buyer', { method: 'POST', json: body }),

  signupFarmer: (body: FarmerSignupBody) =>
    api<AuthResult>('/auth/signup/farmer', { method: 'POST', json: body }),

  login: (email: string, password: string) =>
    api<AuthResult>('/auth/login', { method: 'POST', json: { email, password } }),

  /** Always resolves the same way, whether or not the email has an account. */
  forgotPassword: (email: string) =>
    api<{ message: string }>('/auth/password/forgot', { method: 'POST', json: { email } }),

  /** Token from the emailed link. Signs the user in (every other device is signed out). */
  resetPassword: (token: string, password: string) =>
    api<AuthResult>('/auth/password/reset', { method: 'POST', json: { token, password } }),

  /** Revokes this device's session in the API and clears the auth cookies. */
  logout: () => api<void>('/auth/logout', { method: 'POST' }),

  /** Signed in: change password (other devices are signed out, this one stays). */
  changePassword: (currentPassword: string, newPassword: string) =>
    api<void>('/auth/password/change', {
      method: 'POST',
      json: { currentPassword, newPassword },
    }),

  /** Token from the verification email's link. */
  verifyEmail: (token: string) =>
    api<void>('/auth/email/verify', { method: 'POST', json: { token } }),

  /** Signed in: email a fresh verification link. */
  resendVerification: () => api<void>('/auth/email/verify/resend', { method: 'POST' }),
};
