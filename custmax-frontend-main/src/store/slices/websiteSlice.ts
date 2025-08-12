import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { domainAPI, subscriptionAPI, paymentAPI, websiteAPI } from '@/lib/api';
import type { 
  SubscribeToPlanRequest, 
  SubscribeToPlanResponse,
  ConfirmPaymentResponse,
  CreateWebsiteRequest,
  CreateWebsiteResponse,
  GetUserWebsiteDetailsResponse
} from '@/lib/api';

// Async thunks
export const checkDomainAvailability = createAsyncThunk(
  'website/checkDomainAvailability',
  async (domain: string) => {
    return await domainAPI.checkDomain({ domain });
  }
);

export const subscribeToPlan = createAsyncThunk(
  'website/subscribeToPlan',
  async (data: SubscribeToPlanRequest) => {
    return await subscriptionAPI.subscribeToPlan(data);
  }
);

export const confirmPayment = createAsyncThunk(
  'website/confirmPayment',
  async (data: { sessionId: string }) => {
    return await paymentAPI.confirmPayment(data);
  }
);

export const createWebsite = createAsyncThunk(
  'website/createWebsite',
  async (data: CreateWebsiteRequest) => {
    return await websiteAPI.createWebsite(data);
  }
);

export const fetchUserWebsites = createAsyncThunk(
  'website/fetchUserWebsites',
  async () => {
    return await websiteAPI.getUserWebsiteDetails();
  }
);

// Types
export interface PricingPlan {
  id: number;
  name: string;
  price: number;
  billing: 'monthly' | 'yearly';
  features: string[];
  type: 'regular' | 'addon';
}

export interface WebsiteState {
  // Domain checking
  domain: string;
  isDomainAvailable: boolean | null;
  domainCheckLoading: boolean;
  domainCheckError: string | null;
  
  // Plan selection
  selectedPlans: PricingPlan[];
  planSelectionStep: boolean;
  
  // Subscription
  subscriptionLoading: boolean;
  subscriptionError: string | null;
  subscriptionData: SubscribeToPlanResponse | null;
  
  // Payment
  paymentLoading: boolean;
  paymentError: string | null;
  paymentData: ConfirmPaymentResponse | null;
  
  // Website creation
  websiteLoading: boolean;
  websiteError: string | null;
  websiteData: CreateWebsiteResponse | null;
  
  // User websites
  userWebsites: GetUserWebsiteDetailsResponse[];
  userWebsitesLoading: boolean;
  userWebsitesError: string | null;
  
  // UI state
  showLoginDialog: boolean;
  currentStep: 'hero' | 'domain' | 'plans' | 'payment' | 'website' | 'complete';
}

const initialState: WebsiteState = {
  domain: '',
  isDomainAvailable: null,
  domainCheckLoading: false,
  domainCheckError: null,
  
  selectedPlans: [],
  planSelectionStep: false,
  
  subscriptionLoading: false,
  subscriptionError: null,
  subscriptionData: null,
  
  paymentLoading: false,
  paymentError: null,
  paymentData: null,
  
  websiteLoading: false,
  websiteError: null,
  websiteData: null,
  
  userWebsites: [],
  userWebsitesLoading: false,
  userWebsitesError: null,
  
  showLoginDialog: false,
  currentStep: 'hero',
};

const websiteSlice = createSlice({
  name: 'website',
  initialState,
  reducers: {
    setDomain: (state, action: PayloadAction<string>) => {
      state.domain = action.payload;
    },
    addSelectedPlan: (state, action: PayloadAction<PricingPlan>) => {
      const plan = action.payload;
      const existingIndex = state.selectedPlans.findIndex(p => p.id === plan.id);
      if (existingIndex === -1) {
        state.selectedPlans.push(plan);
      }
    },
    removeSelectedPlan: (state, action: PayloadAction<number>) => {
      state.selectedPlans = state.selectedPlans.filter(p => p.id !== action.payload);
    },
    setCurrentStep: (state, action: PayloadAction<WebsiteState['currentStep']>) => {
      state.currentStep = action.payload;
    },
    setShowLoginDialog: (state, action: PayloadAction<boolean>) => {
      state.showLoginDialog = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Domain availability check
    builder
      .addCase(checkDomainAvailability.pending, (state) => {
        state.domainCheckLoading = true;
        state.domainCheckError = null;
        state.isDomainAvailable = null;
      })
      .addCase(checkDomainAvailability.fulfilled, (state, action) => {
        state.domainCheckLoading = false;
        state.isDomainAvailable = action.payload;
      })
      .addCase(checkDomainAvailability.rejected, (state, action) => {
        console.error('Domain check error:', action.error);
        state.domainCheckLoading = false;
        state.domainCheckError = action.error.message || 'Failed to check domain';
        state.isDomainAvailable = false;
      });

    // Subscription
    builder
      .addCase(subscribeToPlan.pending, (state) => {
        state.subscriptionLoading = true;
        state.subscriptionError = null;
      })
      .addCase(subscribeToPlan.fulfilled, (state, action) => {
        state.subscriptionLoading = false;
        state.subscriptionData = action.payload;
        if (action.payload.status === 'SUCCESS' && action.payload.paymentIntent.sessionUrl) {
          // Redirect to payment URL will be handled in the component
          state.currentStep = 'payment';
        }
      })
      .addCase(subscribeToPlan.rejected, (state, action) => {
        state.subscriptionLoading = false;
        state.subscriptionError = action.error.message || 'Failed to subscribe to plan';
      });

    // Payment confirmation
    builder
      .addCase(confirmPayment.pending, (state) => {
        state.paymentLoading = true;
        state.paymentError = null;
      })
      .addCase(confirmPayment.fulfilled, (state, action) => {
        state.paymentLoading = false;
        state.paymentData = action.payload;
        if (action.payload.status === 'SUCCESS') {
          state.currentStep = 'website';
        }
      })
      .addCase(confirmPayment.rejected, (state, action) => {
        state.paymentLoading = false;
        state.paymentError = action.error.message || 'Failed to confirm payment';
      });

    // Website creation
    builder
      .addCase(createWebsite.pending, (state) => {
        state.websiteLoading = true;
        state.websiteError = null;
      })
      .addCase(createWebsite.fulfilled, (state, action) => {
        state.websiteLoading = false;
        state.websiteData = action.payload;
        if (action.payload.success) {
          state.currentStep = 'complete';
        }
      })
      .addCase(createWebsite.rejected, (state, action) => {
        state.websiteLoading = false;
        state.websiteError = action.error.message || 'Failed to create website';
      });

    // Fetch user websites
    builder
      .addCase(fetchUserWebsites.pending, (state) => {
        state.userWebsitesLoading = true;
        state.userWebsitesError = null;
      })
      .addCase(fetchUserWebsites.fulfilled, (state, action) => {
        state.userWebsitesLoading = false;
        state.userWebsites = action.payload;
      })
      .addCase(fetchUserWebsites.rejected, (state, action) => {
        state.userWebsitesLoading = false;
        state.userWebsitesError = action.error.message || 'Failed to fetch user websites';
      });
  },
});

export const {
  setDomain,
  addSelectedPlan,
  removeSelectedPlan,
  setCurrentStep,
  setShowLoginDialog,
} = websiteSlice.actions;

export default websiteSlice.reducer;
