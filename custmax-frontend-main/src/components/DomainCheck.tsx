'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, X, Loader2 } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { useSession } from 'next-auth/react';
import { setDomain } from '@/store/slices/websiteSlice';
import { useDispatch } from 'react-redux';

interface DomainCheckProps {
  domain: string;
  onDomainChange: (domain: string) => void;
  onDomainSubmit: (domain: string) => void;
  isLoading: boolean;
  isAvailable: boolean | null;
  error: string | null;
  isLoggedIn?: boolean;
}

export default function DomainCheck({
  domain,
  onDomainChange,
  onDomainSubmit,
  isLoading,
  isAvailable,
  error,
}: DomainCheckProps) {
  const [inputValue, setInputValue] = useState(domain);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const { data: session} = useSession();
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^a-zA-Z0-9-]/g, "");
    setInputValue(value);
    localStorage.setItem('domain', value);
    dispatch(setDomain(value)); // Update the store with the domain
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onDomainChange(value);
      if (value.trim()) {
        onDomainChange(value.trim());
      }
    }, 500);
  };

  const handleSubmit = () => {
      onDomainChange(inputValue); // This will trigger login dialog
      dispatch(setDomain(inputValue)); // Update the store with the domain
      localStorage.setItem('domain', inputValue);
      if (inputValue.trim()) {
        onDomainSubmit(inputValue.trim());
      }
  };

  const getStatusIcon = () => {
    if (isLoading) {
      return <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />;
    }
    if (isAvailable === true) {
      return <Check className="h-5 w-5 text-green-500" />;
    }
    if (isAvailable === false) {
      return <X className="h-5 w-5 text-red-500" />;
    }
    return null;
  };

  const getStatusMessage = () => {
    if (error) {
      return <p className="text-destructive text-sm mt-2">{error}</p>;
    }
    if (isAvailable === true) {
      return <p className="text-green-600 text-sm mt-2">Domain is available! ✔</p>;
    }
    if (isAvailable === false) {
      return <p className="text-destructive text-sm mt-2">Domain is not available. Try another name. ❌</p>;
    }
    return null;
  };

  return (
    <div className="flex flex-col items-center justify-center mb-6">
      <div className="flex items-center">
        <Input
          value={inputValue}
          onChange={handleChange}
          placeholder="yourname"
          className="max-w-xs rounded-r-none bg-background text-foreground border-border"
          disabled={isLoading}
        />
        <span className="px-3 py-2 bg-muted text-muted-foreground rounded-r-md border border-l-0 border-border">
          .chtrak.com
        </span>
        {getStatusIcon() && (
          <div className="ml-3">
            {getStatusIcon()}
          </div>
        )}
      </div>
      
      {getStatusMessage()}
      
      <div className="h-4" />
      <Button
        type="submit"
        className="mt-4 bg-primary text-primary-foreground rounded-md px-4 py-2 hover:bg-primary/90"
        disabled={!inputValue || isLoading}
        onClick={handleSubmit}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Checking...
          </>
        ) : !session ? (
          'Please Login First'
        ) : (
          'Start a Website'
        )}
      </Button>
    </div>
  );
}
