'use client';
import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X, Loader2 } from 'lucide-react';
import { confirmPayment, createWebsite } from '@/store/slices/websiteSlice';
import type { RootState, AppDispatch } from '@/store';
import WebsiteCreated from '@/components/WebsiteCreated';

function PaymentSuccessContent() {
  const dispatch = useDispatch<AppDispatch>();
  const searchParams = useSearchParams();
  const [step, setStep] = useState<'confirming' | 'creating' | 'complete' | 'error'>('confirming');
  
  const {
    paymentError,
    paymentData,
    websiteError,
    websiteData,
    domain, 
  } = useSelector((state: RootState) => state.website);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (sessionId) {
      // Confirm payment
      dispatch(confirmPayment({ sessionId }));
    } else {
      setStep('error');
    }
  }, [dispatch, searchParams]);

  useEffect(() => {
    if (paymentData) {
      if (paymentData.status === 'SUCCESS') {
        setStep('creating');
        // Create website after successful payment
        const websiteDomain = localStorage.getItem('domain') || 'mywebsite'; // fallback if domain is not set
        dispatch(createWebsite({
          name: websiteDomain,
          domain: `${websiteDomain}`,
          title: `${websiteDomain} Website`,
          description: `Website for ${websiteDomain}`,
          industry: 'General',
        }));
      } else {
        setStep('error');
      }
    }
  }, [paymentData, dispatch, domain]);

  useEffect(() => {
    if (websiteData && websiteData.success) {
      setStep('complete');
    } else if (websiteError) {
      setStep('error');
    }
  }, [websiteData, websiteError]);

  const handleStartOver = () => {
    window.location.href = '/';
  };

  const renderContent = () => {
    switch (step) {
      case 'confirming':
        return (
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                Confirming Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600">
                Please wait while we confirm your payment...
              </p>
            </CardContent>
          </Card>
        );
      case 'creating':
        return (
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-green-600" />
                Creating Your Website
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-green-600">
                  <Check className="h-5 w-5" />
                  Payment confirmed
                </div>
                <div className="flex items-center gap-2 text-blue-600">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Setting up your website...
                </div>
                <p className="text-gray-600 text-sm">
                  This usually takes 1-2 minutes
                </p>
              </div>
            </CardContent>
          </Card>
        );

      case 'complete':
        return websiteData ? (
          <WebsiteCreated 
            websiteData={websiteData}
            onStartOver={handleStartOver}
          />
        ) : null;

      case 'error':
        return (
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2 text-red-600">
                <X className="h-6 w-6" />
                Payment Failed
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">
                {paymentError || websiteError || 'There was an issue processing your payment.'}
              </p>
              <div className="space-y-2">
                <Button onClick={() => window.location.href = '/'} className="w-full">
                  Try Again
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => window.location.href = '/support'}
                  className="w-full"
                >
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {renderContent()}
      </div>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                Loading...
              </CardTitle>
            </CardHeader>
          </Card>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
