"use client";

import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import { Loader2 } from "lucide-react";
import React from "react";
import DomainCheck from '@/components/DomainCheck';
import PlanSelection from '@/components/PlanSelection';
import WebsiteCreated from '@/components/WebsiteCreated';
import { useSession } from "next-auth/react";

import {
    setShowLoginDialog,
    checkDomainAvailability,
    setCurrentStep,
} from '@/store/slices/websiteSlice';

export const RenderCurrentStep: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
    const { data: session } = useSession();

    const {
        domain,
        isDomainAvailable,
        domainCheckLoading,
        domainCheckError,
        websiteData,
        currentStep
    } = useSelector((state: RootState) => state.website);

    const handleDomainChange = (newDomain: string) => {
        if (!session) {
            dispatch(setShowLoginDialog(true));
            return;
        }
        dispatch(checkDomainAvailability(newDomain));
    };

    const handleDomainSubmit = async (domainToCheck: string) => {
        if (!session) {
            dispatch(setShowLoginDialog(true));
            return;
        }
        // check domain availability
        const result = await dispatch(checkDomainAvailability(domainToCheck)).unwrap();
        if (result === true) {
            dispatch(setCurrentStep('plans'));
        }
    };

    const handlePlanSelect = async () => {
        if (!session) {
            dispatch(setShowLoginDialog(true));
            return;
        }
        // TODO: handle plan selection logic here
        // dispatch(setSelectedPlans(plans));
        dispatch(setCurrentStep('payment'));
    };

    const handleBackToDomain = () => {
        dispatch(setCurrentStep('domain'));
    };

    const handleStartOver = () => {
        // dispatch(resetWebsiteState());
    };


    switch (currentStep) {
        case "domain":
            return (
                <DomainCheck
                    domain={domain}
                    onDomainChange={handleDomainChange}
                    onDomainSubmit={handleDomainSubmit}
                    isLoading={domainCheckLoading}
                    isAvailable={isDomainAvailable}
                    error={domainCheckError}
                />
            );
        case "plans":
            return (
                <PlanSelection
                    onPlanSelect={handlePlanSelect}
                    onBack={handleBackToDomain}
                />
            );
        case "payment":
            return (
                <div className="max-w-md mx-auto text-center">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Processing Payment</h3>
                        <p className="text-gray-600">Redirecting to payment processor...</p>
                    </div>
                </div>
            );
        case "complete":
            return websiteData ? (
                <WebsiteCreated websiteData={websiteData} onStartOver={handleStartOver} />
            ) : null;
        default:
            return (
                <DomainCheck
                    domain={domain}
                    onDomainChange={handleDomainChange}
                    onDomainSubmit={handleDomainSubmit}
                    isLoading={domainCheckLoading}
                    isAvailable={isDomainAvailable}
                    error={domainCheckError}
                />
            );
    }  
};