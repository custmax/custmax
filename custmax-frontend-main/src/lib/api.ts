import { getSession } from "next-auth/react";

// Base API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

// Utility function to make authenticated requests
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const session = await getSession();
  const token = session?.user?.token;
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
};

// ============ User Management API ============

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: number;
  username: string;
  status: string; // If you have a UserStatus enum, replace with that type
  token: string;
}

export interface UserRegisterRequest {
  email: string;
  password: string;
  nickname: string;
  inviteCode: string;
}

export interface UserRegisterResponse {
  id: number;
  username: string;
  nickname: string;
  invitedByCode: string;
  createdAt: string; // ISO string, can convert to Date if needed
}

export const userAPI = {
  // Register User
  register: async (
    data: UserRegisterRequest
  ): Promise<UserRegisterResponse> =>
    apiRequest('/api/users/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  // Login
  login: async (
    data: LoginRequest
  ): Promise<LoginResponse> =>
    apiRequest('/api/users/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ============ Invite Code Management API ============

export interface ClaimInviteCodeResponse {
  code: string;
  existed: boolean;
}

export const inviteCodeAPI = {
  // Claim Invite Code
  claimInviteCode: async (
    data: { email: string }
  ): Promise<ClaimInviteCodeResponse> =>
    apiRequest(`/api/invite-codes/claim?email=${encodeURIComponent(data.email)}`, {
      method: 'POST',
    }),
};

// ============ Subscription Management API ============

export enum Billing {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export interface SubscribeToPlanRequest {
  planId: number | null;
  valueAddServiceIds: number[]; // IDs of any additional services selected
  paymentMethod: string;
  autoRenew: boolean;
  duration: number;
  billing: Billing;
}
export interface CreatePaymentIntentResponse {
  sessionId: string;
  sessionUrl: string;
}

export type SubscribeToPlanStatus = 'SUCCESS' | 'FAILED';

export interface SubscribeToPlanResponse {
  status: SubscribeToPlanStatus;
  subscriptionId: number;
  paymentIntent: CreatePaymentIntentResponse;
}

export const subscriptionAPI = {
  // Subscribe to Plan (Spring Boot backend)
  subscribeToPlan: async (
    data: SubscribeToPlanRequest
  ): Promise<SubscribeToPlanResponse> =>
    apiRequest('/api/subscriptions/plan', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ============ Payment API ============


export type ConfirmPaymentStatus = 'SUCCESS' | 'FAILURE' | 'PENDING';

export interface ConfirmPaymentResponse {
  status: ConfirmPaymentStatus;
  subscriptionId: number;
}

export const paymentAPI = {
  // Confirm payment and activate subscription
  confirmPayment: async (
    data: { sessionId: string }
  ): Promise<ConfirmPaymentResponse> =>
    apiRequest(`/api/payment/confirm?sessionId=${encodeURIComponent(data.sessionId)}`, {
      method: 'POST',
    }),
};
// ============ Domain API ============



export interface WhoisResponse {
  code: number;
  email: string;
  phone: string;
  LLC: string;
  reg_url: string;
  whois_server: string;
  domain_status: string[];
  dns: string[];
  reg_date: string;
  updated_date: string;
  exp_date: string;
}

export const domainAPI = {
  // Check if a specific subdomain name is available in .chtrak.com TLD
  checkDomain: async (data: { domain: string }): Promise<boolean> =>
    apiRequest(`/api/domains/availability?domainName=${encodeURIComponent(data.domain)}`),

  // Search domain availability across multiple TLDs and get WHOIS info
  verifyCustomDomain: async (data: { name: string }): Promise<WhoisResponse> =>
    apiRequest(`/api/domains/serach?name=${encodeURIComponent(data.name)}`),
};


// ============ Website Management API ============

export interface CreateWebsiteRequest {
  name: string;
  domain: string;
  title: string;
  description: string;
  industry: string
}
export interface CreateWebsiteResponse {
  siteurl: string;
  adminUser: string;
  adminPassword: string;
  success: boolean;
}

export enum WebsiteStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED',
}

export interface GetUserWebsiteDetailsResponse {
  id: number;
  name: string;
  permalinkStructure: string;
  status: WebsiteStatus;
  isMultisite: boolean;
  createdAt: string;
  updatedAt: string;
}


export const websiteAPI = {
  createWebsite: async (
    data: CreateWebsiteRequest
  ): Promise<CreateWebsiteResponse> =>
    apiRequest('/api/websites', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getUserWebsiteDetails: async(): Promise<GetUserWebsiteDetailsResponse[]> =>
    apiRequest('/api/users/me/websites', {
      method: 'GET'
    })
};

