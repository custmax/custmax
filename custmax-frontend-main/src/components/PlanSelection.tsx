'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useState } from 'react';
import type { PricingPlan } from '@/store/slices/websiteSlice';

interface PlanSelectionProps {
  onPlanSelect: (plans: PricingPlan[]) => void;
  onBack: () => void;
}

const REGULAR_PLANS: PricingPlan[] = [
  {
    id: 1,
    name: 'Free Plan',
    price: 0,
    billing: 'monthly',
    features: ['Basic features', 'Limited storage', 'Community support'],
    type: 'regular',
  },
  {
    id: 2,
    name: 'Premium Plan',
    price: 9.99,
    billing: 'monthly',
    features: [
      '10GB storage',
      '10GB bandwidth',
      'Email support',
      '$83.92/yr (Save 30%)'
    ],
    type: 'regular',
  },
  {
    id: 3,
    name: 'Premium+ Plan',
    price: 19.98,
    billing: 'monthly',
    features: [
      '10GB storage',
      '10GB bandwidth',
      'Custom domain',
      'Priority support',
      '$167.83/yr (Save 30%)'
    ],
    type: 'regular',
  },
];

const ADDON_SERVICES: PricingPlan[] = [
  {
    id: 4,
    name: 'Social Media Automation',
    price: 9.99,
    billing: 'monthly',
    features: ['Auto-posting', 'Content scheduling', 'Analytics'],
    type: 'addon',
  },
  {
    id: 2,
    name: 'Email Marketing',
    price: 9.99,
    billing: 'monthly',
    features: ['Email campaigns', 'Subscriber management', 'Templates'],
    type: 'addon',
  },
  {
    id: 5,
    name: 'SEO Optimization',
    price: 9.99,
    billing: 'monthly',
    features: ['Keyword research', 'Meta optimization', 'Site analysis'],
    type: 'addon',
  },
];

export default function PlanSelection({ onPlanSelect, onBack }: PlanSelectionProps) {
  const [selectedRegularPlan, setSelectedRegularPlan] = useState<PricingPlan | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<PricingPlan[]>([]);
  const [selectedBilling, setSelectedBilling] = useState<'monthly' | 'yearly'>('monthly');

  const handleBillingSelect = (plan: PricingPlan, billing: 'monthly' | 'yearly') => {
    setSelectedRegularPlan(plan);
    setSelectedBilling(billing);
  };

  const handleAddonToggle = (addon: PricingPlan) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.id === addon.id);
      if (exists) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  const handleContinue = () => {
    if (selectedRegularPlan) {
      let finalPlan = { ...selectedRegularPlan };
      
      if (selectedBilling === 'yearly') {
        if (selectedRegularPlan.name === 'Premium Plan') {
          finalPlan = {
            ...selectedRegularPlan,
            price: 83.92,
            billing: 'yearly' as const,
          };
        } else if (selectedRegularPlan.name === 'Premium+ Plan') {
          finalPlan = {
            ...selectedRegularPlan,
            price: 167.83,
            billing: 'yearly' as const,
          };
        }
      }
      
      const allSelected = [finalPlan, ...selectedAddons];
      onPlanSelect(allSelected);
    }
  };

  const getTotalPrice = () => {
    let total = 0;
    let duration = 0;
    if (selectedRegularPlan) {
      if (selectedBilling === 'yearly') {
        duration = 12; // Yearly billing
        if (selectedRegularPlan.name === 'Premium Plan') {
          total = 83.92;
        } else if (selectedRegularPlan.name === 'Premium+ Plan') {
          total = 167.83;
        } else {
          total = selectedRegularPlan.price;
        }
      } else {
        duration = 1; // Monthly billing
        total = selectedRegularPlan.price;
      }
    }
    
    selectedAddons.forEach(addon => {
      total += addon.price * duration;
    });
    return total;
  };

  const getDisplayPrice = () => {
    if (!selectedRegularPlan) return { price: 0, billing: 'monthly' };
    
    if (selectedBilling === 'yearly') {
      if (selectedRegularPlan.name === 'Premium Plan') {
        return { price: 83.92, billing: 'yearly' };
      } else if (selectedRegularPlan.name === 'Premium+ Plan') {
        return { price: 167.83, billing: 'yearly' };
      }
    }
    
    return { price: selectedRegularPlan.price, billing: selectedBilling };
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <Button 
          onClick={onBack} 
          variant="outline" 
          className="mb-4 border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
        >
          ← Back to Domain Check
        </Button>
        <h2 className="text-3xl font-bold mb-2 text-foreground">Choose Your Plan</h2>
        <p className="text-muted-foreground">Select a plan that fits your needs</p>
      </div>

      {/* Regular Plans */}
      <div className="mb-12">
        <h3 className="text-2xl font-semibold mb-6 text-foreground">Regular Plans</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {REGULAR_PLANS.map((plan) => (
            <Card 
              key={plan.id}
              className={`cursor-pointer transition-all ${
                selectedRegularPlan?.id === plan.id 
                  ? 'ring-2 ring-primary bg-primary/5' 
                  : 'hover:shadow-lg hover:border-primary/50'
              }`}
              onClick={() => setSelectedRegularPlan(plan)}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-card-foreground">{plan.name}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {plan.name === 'Premium Plan' && (
                        <>
                          $9.99/mo{' '}
                          <span className="text-muted-foreground text-xs">
                            ($83.91/yr <span className="text-green-600">Save 30%</span>)
                          </span>
                        </>
                      )}
                      {plan.name === 'Premium+ Plan' && (
                        <>
                          $19.98/mo{' '}
                          <span className="text-muted-foreground text-xs">
                            ($167.83/yr <span className="text-green-600">Save 30%</span>)
                          </span>
                        </>
                      )}
                      {plan.name === 'Free Plan' && (
                        <>$0/mo</>
                      )}
                    </CardDescription>
                  </div>
                  {selectedRegularPlan?.id === plan.id && (
                    <Check className="h-6 w-6 text-primary" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-card-foreground">
                      <Check className="h-4 w-4 text-green-600 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {(plan.name === 'Premium Plan' || plan.name === 'Premium+ Plan') && (
                  <div className="flex flex-col gap-2">
                    <Button
                      className={`w-full border-border ${
                        selectedRegularPlan?.id === plan.id && selectedBilling === 'monthly'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-background text-foreground hover:bg-accent hover:text-accent-foreground'
                      }`}
                      variant={
                        selectedRegularPlan?.id === plan.id && selectedBilling === 'monthly'
                          ? 'default'
                          : 'outline'
                      }
                      onClick={e => {
                        e.stopPropagation();
                        handleBillingSelect(plan, 'monthly');
                      }}
                    >
                      Subscribe Monthly
                    </Button>
                    <Button
                      className={`w-full ${
                        selectedRegularPlan?.id === plan.id && selectedBilling === 'yearly'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      }`}
                      onClick={e => {
                        e.stopPropagation();
                        handleBillingSelect(plan, 'yearly');
                      }}
                    >
                      Subscribe Yearly <span className="ml-1 text-xs">(Recommend)</span>
                    </Button>
                  </div>
                )}
                {plan.name === 'Free Plan' && (
                  <Button
                    className={`w-full border-border ${
                      selectedRegularPlan?.id === plan.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-background text-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                    variant={selectedRegularPlan?.id === plan.id ? 'default' : 'outline'}
                    onClick={e => {
                      e.stopPropagation();
                      handleBillingSelect(plan, 'monthly');
                    }}
                  >
                    Choose Free
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Value-Added Services */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold mb-6 text-foreground">Value-Added Services</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {ADDON_SERVICES.map((addon) => {
            const isSelected = selectedAddons.find(a => a.id === addon.id);
            return (
              <Card 
                key={addon.id}
                className={`cursor-pointer transition-all ${
                  isSelected 
                    ? 'ring-2 ring-green-500 bg-green-500/5' 
                    : 'hover:shadow-lg hover:border-primary/50'
                }`}
                onClick={() => handleAddonToggle(addon)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-card-foreground">{addon.name}</CardTitle>
                      <CardDescription className="text-muted-foreground">${addon.price}/mo</CardDescription>
                    </div>
                    {isSelected ? (
                      <Check className="h-6 w-6 text-green-600" />
                    ) : (
                      <div className="h-6 w-6 border-2 border-muted-foreground rounded"></div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {addon.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-card-foreground">
                        <Check className="h-4 w-4 text-green-600 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Summary and Continue */}
      {selectedRegularPlan && (
        <div className="bg-muted/30 border border-border p-6 rounded-lg">
          <h4 className="text-lg font-semibold mb-4 text-foreground">Order Summary</h4>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-foreground">
              <span>
                {selectedRegularPlan.name} 
                <span className="text-muted-foreground text-sm ml-2">
                  ({getDisplayPrice().billing === 'yearly' ? 'Yearly' : 'Monthly'})
                </span>
              </span>
              <span>
                ${getDisplayPrice().price}
                {getDisplayPrice().billing === 'yearly' ? '/yr' : '/mo'}
              </span>
            </div>
            {selectedAddons.map((addon) => (
              <div key={addon.id} className="flex justify-between text-foreground">
                <span>
                  {addon.name}
                  <span className="text-muted-foreground text-sm ml-2">(Monthly)</span>
                </span>
                <span>${addon.price}/mo</span>
              </div>
            ))}
            <div className="border-t border-border pt-2 font-semibold flex justify-between text-foreground">
              <span>Total</span>
              <span>
                ${getTotalPrice().toFixed(2)}
                {getDisplayPrice().billing === 'yearly' ? '/yr' : '/mo'}
              </span>
            </div>
            {selectedBilling === 'yearly' && (selectedRegularPlan.name === 'Premium Plan' || selectedRegularPlan.name === 'Premium+ Plan') && (
              <div className="text-green-600 text-sm">
                ✓ You&apos;re saving 30% with yearly billing!
              </div>
            )}
          </div>
          <Button 
            onClick={handleContinue}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Continue to Payment
          </Button>
        </div>
      )}
    </div>
  );
}
