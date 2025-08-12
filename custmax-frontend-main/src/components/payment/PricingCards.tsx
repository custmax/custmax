'use client'

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export function PricingCards() {
  const plans = [
    {
      name: "Free Plan",
      price: "$0",
      period: "/mo",
      description: "Perfect for getting started",
      features: [
        "Basic features",
        "Limited storage", 
        "Community support"
      ],
      buttonText: "Choose Free",
      buttonVariant: "outline" as const,
      popular: false
    },
    {
      name: "Premium Plan", 
      price: "$9.99",
      period: "/mo",
      originalPrice: "$83.92/yr",
      discount: "Save 30%",
      description: "Best for growing businesses",
      features: [
        "10GB storage",
        "10GB bandwidth",
        "Email support",
        "$83.92/yr (Save 30%)"
      ],
      buttonText: "Subscribe Monthly",
      buttonVariant: "default" as const,
      popular: true
    },
    {
      name: "Premium+ Plan",
      price: "$19.98",
      period: "/mo", 
      originalPrice: "$167.83/yr",
      discount: "Save 30%",
      description: "For professional teams",
      features: [
        "10GB storage",
        "10GB bandwidth", 
        "Custom domain",
        "Priority support",
        "$167.83/yr (Save 30%)"
      ],
      buttonText: "Subscribe Monthly",
      buttonVariant: "default" as const,
      popular: false
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {plans.map((plan, index) => (
        <Card 
          key={index}
          className={`relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
            plan.popular 
              ? 'border-primary bg-card shadow-lg ring-2 ring-primary/20' 
              : 'bg-card hover:border-primary/50'
          }`}
        >
          {plan.popular && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                Recommended
              </span>
            </div>
          )}
          
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-bold text-foreground">
              {plan.name}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {plan.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="text-center pb-4">
            <div className="mb-4">
              <span className="text-4xl font-bold text-foreground">{plan.price}</span>
              <span className="text-muted-foreground">{plan.period}</span>
              {plan.originalPrice && (
                <div className="text-sm text-muted-foreground mt-1">
                  ({plan.originalPrice} <span className="text-green-600">{plan.discount}</span>)
                </div>
              )}
            </div>

            <ul className="space-y-3 text-left">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-sm text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>

          <CardFooter className="pt-4">
            <Button 
              variant={plan.buttonVariant}
              className={`w-full ${
                plan.popular 
                  ? 'bg-primary hover:bg-primary/90 text-primary-foreground' 
                  : ''
              }`}
            >
              {plan.buttonText}
            </Button>
            {plan.name.includes("Premium") && (
              <Button 
                variant="default"
                className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Subscribe Yearly (Recommend)
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
