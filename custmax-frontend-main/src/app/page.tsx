"use client";
import { MainContent } from '@/components/home/MainContent';
import { Button } from '@/components/ui/button';
import { LoginDialog } from '@/components/ui/auth/login-dialog';
import { useDispatch, useSelector } from 'react-redux';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Script from "next/script";
import type { RootState, AppDispatch } from '@/store';
import { 
  setShowLoginDialog, 
  setCurrentStep,
  fetchUserWebsites,
} from '@/store/slices/websiteSlice';

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const {
    showLoginDialog,
    currentStep,
  } = useSelector((state: RootState) => state.website);

  // Check if user has websites after login
  useEffect(() => {
    if (session && status === 'authenticated') {
      // Always fetch user websites when session becomes available
      dispatch(fetchUserWebsites()).then((result) => {
        if (fetchUserWebsites.fulfilled.match(result) && result.payload.length > 0) {
          // User has websites, redirect to dashboard
          router.push('/dashboard');
        }
      });
    }
  }, [session, status, dispatch, router]);

  // Handle login dialog close
  const handleLoginDialogClose = () => {
      dispatch(setShowLoginDialog(false));
  };

  // Handle successful login
  const handleLoginSuccess = () => {
      dispatch(setShowLoginDialog(false));
      // If user was trying to start website creation, go to domain step
      if (currentStep === 'hero') {
          dispatch(setCurrentStep('domain'));
      }
      // The useEffect will handle checking for existing websites
  };


  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-6 py-4 bg-white text-black">
        <div className="text-2xl font-bold italic">CustMax</div>
        <div className="flex items-center gap-6">
          {session ? (
            <Button
              variant="outline"
              onClick={() => router.push('/dashboard')}
              className="bg-gray-800 text-white border-gray-700 hover:bg-gray-900 hover:text-white"
            >
              Dashboard
            </Button>
          ) : (
            <>
              <button
                onClick={() => router.push('/pricing')}
                className="text-black hover:text-gray-600 font-medium"
              >
                Pricing
              </button>
              <button
                onClick={() => dispatch(setShowLoginDialog(true))}
                className="text-black hover:text-gray-600 font-medium underline"
              >
                log in
              </button>
              <Button
                onClick={() => router.push('/pricing')}
                className="bg-gray-800 text-white rounded-md px-6 py-2 font-medium hover:bg-gray-900 transition-colors"
              >
                Get Started
              </Button>
            </>
          )}
        </div>
      </header>


      {/* Main Content */}
      <MainContent session={session}  />

    
      {/* Footer */}
      <footer className="w-full py-8 text-white">
        <div className="container mx-auto px-6">
          {/* Social Media Icons */}
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.89 2.749.09.109.105.2.077.32-.085.362-.277 1.122-.314 1.28-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="text-white hover:text-gray-300 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
          
          {/* Copyright and Links */}
          <div className="flex flex-col md:flex-row justify-between items-center text-center">
            <p className="text-sm mb-4 md:mb-0">© 2025 CustMax. All rights reserved.</p>
            <div className="flex gap-8">
              <button
                onClick={() => router.push('/terms')}
                className="text-sm hover:text-gray-300 transition-colors"
              >
                Terms of Use
              </button>
              <button
                onClick={() => router.push('/privacy')}
                className="text-sm hover:text-gray-300 transition-colors"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Login Dialog */}
      <LoginDialog 
        isOpen={showLoginDialog} 
        onOpenChange={handleLoginDialogClose}
        onSuccess={handleLoginSuccess}
      />
      {/* Chatway Widget Script */}
      <Script
        id="chatway"
        strategy="afterInteractive"
        src="https://cdn.chatway.app/widget.js?id=eTvK1b3GZIXf"
      />
    </div>
  );
}