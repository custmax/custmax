import { useSelector, useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { RenderCurrentStep } from '@/components/home/RenderCurrentStep';
import { setShowLoginDialog, setCurrentStep } from '@/store/slices/websiteSlice';
import type { RootState } from '@/store';
import Image from "next/image";

export function MainContent({session} : {session: any}) {
    const dispatch = useDispatch();
    const {
        currentStep,
    } = useSelector((state: RootState) => state.website);
    
    return (
        <main className="container mx-auto px-4 py-16 flex-1">
            {currentStep === 'plans' || currentStep === 'complete' ? (
                // Full width for plan selection and completion
                <div className="w-full">
                    <RenderCurrentStep />
                </div>
            ) : currentStep === 'hero' ? (
                // Hero section with browser mockup - strict layout matching the image
                <div className="max-w-7xl mx-auto px-4">
                    {/* Browser Mockup Container */}
                    <div className="bg-white rounded-2xl shadow-2xl mx-auto text-black overflow-hidden">
                        {/* Browser Header */}
                        <div className="flex items-center gap-3 px-6 py-4 bg-gray-100 border-b">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="flex-1 mx-6">
                                <div className="bg-white rounded-lg px-4 py-2 text-sm text-gray-700 flex items-center gap-1 border">
                                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>https://www.</span>
                                    <span className="text-cyan-400 font-medium">your-website</span>
                                    <span>.com/</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center">
                                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                    </svg>
                                </div>
                                <div className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center">
                                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 lg:p-16 min-h-[600px] relative">
                            {/* Center Content - Main Headline and CTA */}
                            <div className="text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                                <h1 className="text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
                                    Build a website

                                </h1>
                                <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">                                    
                                    in seconds with AI
                                </h2>
                                <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
                                    Prompt, edit, and launch websites with AI.
                                </p>

                                <Button
                                    onClick={() => {
                                        if (!session) {
                                            dispatch(setShowLoginDialog(true));
                                        } else {
                                            dispatch(setCurrentStep('domain'));
                                        }
                                    }}
                                    className="bg-gray-800 text-white rounded-lg px-10 py-4 font-semibold text-lg hover:bg-gray-900 transition-colors shadow-lg"
                                >
                                    Get Started
                                </Button>
                            </div>

                            {/* Left Bottom - Chat Interface */}
                            <div className="absolute bottom-8 left-8 w-80">
                                {/* Chat Background Container */}
                                <div className="bg-white rounded-2xl p-6 shadow-lg border space-y-4">
                                    {/* Chat Header */}
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <span className="text-sm text-gray-600 font-medium">create website by chatting</span>
                                    </div>

                                        {/* CustMax Message with Avatar */}
                                        <div className="flex items-start gap-3">
                                            {/* CustMax Avatar */}
                                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0">
                                                <Image
                                                    src="/custmax-logo.jpg" 
                                                    width={160}
                                                    height={40}
                                                    alt="Custmax Logo" 
                                                    className="w-40 h- rounded object-cover"
                                                />
                                                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-bold text-sm hidden">
                                                    CM
                                                </div>
                                            </div>
                                            {/* CustMax Message */}
                                            <div className="bg-cyan-400 text-black rounded-2xl p-4 shadow-sm">
                                                <p className="text-sm">Hello! Please tell me the website you want to create!</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start justify-end gap-3">
                                            {/* User Message Bubble */}
                                            <div className="bg-white rounded-2xl p-4 max-w-56 shadow-sm border">
                                                <p className="text-sm text-gray-700">
                                                    I am running a packaging factory, please help me to create a website to exhibit all my products, so that I can get more inquiries.
                                                </p>
                                            </div>
                                            {/* User Avatar */}
                                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200 flex-shrink-0 flex items-center justify-center bg-gray-100">
                                                <span className="text-gray-500 font-semibold text-base">U</span>
                                            </div>
                                        </div>
                                </div>
                            </div>

                            {/* Right Bottom - Product Showcase */}
                            <div className="absolute bottom-8 right-8">
                                <div className="rounded-2xl shadow-lg border w-72 bg-white overflow-hidden p-0">
                                    <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                                            <Image
                                                src="/adjustable-table.jpg"
                                                alt="Adjustable Table"
                                                width={288}
                                                height={216}
                                                className="w-full h-full object-cover"
                                                onError={() => {
                                                    // Handle error if needed
                                                    console.log('Image failed to load');
                                                }}
                                            />
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center hidden">
                                            <div className="w-20 h-16 bg-white rounded-lg shadow-md border flex items-center justify-center">
                                                <div className="w-12 h-10 bg-gray-300 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* 新增产品价格文字 */}
                                    <div className="px-4 py-3 text-center">
                                        <span className="text-base font-semibold text-gray-900">
                                            adjustable table only <span className="text-cyan-500">$99.99</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                // Domain check and other steps
                <div className="max-w-4xl mx-auto text-center">
                    <RenderCurrentStep />
                </div>
            )}
        </main>
    );
}
