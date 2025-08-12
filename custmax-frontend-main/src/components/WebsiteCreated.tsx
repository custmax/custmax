'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { CreateWebsiteResponse } from '@/lib/api';

interface WebsiteCreatedProps {
  websiteData: CreateWebsiteResponse;
  onStartOver: () => void;
}

export default function WebsiteCreated({ websiteData, onStartOver }: WebsiteCreatedProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const openAdminPanel = () => {
    const adminUrl = `${websiteData.siteurl}/wp-admin`;
    window.open(adminUrl, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-3 rounded-full">
            <Check className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-green-600 mb-2">
          Website Created Successfully! 🎉
        </h2>
        <p className="text-gray-600">
          Your website is now live and ready to be customized
        </p>
      </div>

      <div className="space-y-6">
        {/* Website URL */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5" />
              Your Website
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
              <div>
                <p className="font-medium">Website URL:</p>
                <a 
                  href={websiteData.siteurl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  {websiteData.siteurl}
                </a>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyToClipboard(websiteData.siteurl, 'siteurl')}
                >
                  {copiedField === 'siteurl' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.open(websiteData.siteurl, '_blank')}
                >
                  Visit Site
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Admin Panel Access */}
        <Card>
          <CardHeader>
            <CardTitle>Admin Panel Access</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 text-sm mb-2">
                <strong>Important:</strong> Save these credentials securely. You&apos;ll need them to manage your website.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Admin URL:</label>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded">
                  <code className="flex-1 text-sm break-all">
                    {websiteData.siteurl}/wp-admin
                  </code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(`${websiteData.siteurl}/wp-admin`, 'adminurl')}
                  >
                    {copiedField === 'adminurl' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Username:</label>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded">
                  <code className="flex-1 text-sm">
                    {websiteData.adminUser}
                  </code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(websiteData.adminUser, 'username')}
                  >
                    {copiedField === 'username' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium">Password:</label>
                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded">
                  <code className="flex-1 text-sm font-mono">
                    {websiteData.adminPassword}
                  </code>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(websiteData.adminPassword, 'password')}
                  >
                    {copiedField === 'password' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </div>

            <Button 
              onClick={openAdminPanel}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Admin Panel
            </Button>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-1">
                  1
                </div>
                <div>
                  <p className="font-medium">Customize your website</p>
                  <p className="text-gray-600 text-sm">
                    Use the WordPress admin panel to customize your site&apos;s appearance, add content, and configure settings.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-1">
                  2
                </div>
                <div>
                  <p className="font-medium">Add your content</p>
                  <p className="text-gray-600 text-sm">
                    Create pages, add blog posts, upload images, and build your online presence.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mt-1">
                  3
                </div>
                <div>
                  <p className="font-medium">Monitor and optimize</p>
                  <p className="text-gray-600 text-sm">
                    Track your website&apos;s performance and make improvements based on visitor feedback.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-center">
          <Button 
            onClick={onStartOver}
            variant="outline"
          >
            Create Another Website
          </Button>
        </div>
      </div>
    </div>
  );
}
