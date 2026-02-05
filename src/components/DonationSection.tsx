import React, { useState } from 'react';
import { Heart, Copy, Check, QrCode, Building2, CreditCard } from 'lucide-react';

const DonationSection: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const bankDetails = {
    accountName: "Sabka Shah Yogga Foundation",
    accountNumber: "1234567890123456",
    ifscCode: "SBIN0001234",
    bankName: "State Bank of India",
    branch: "Shikarpur Branch, Uttar Pradesh"
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="donate" className="py-16 bg-gradient-to-br from-primary via-primary-dark to-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-yellow/20 mb-6">
              <Heart className="h-10 w-10 text-accent-yellow" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Support Our Cause
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Your generous contribution helps us continue our mission of empowering communities through education, 
              environmental conservation, and healthcare. Every donation makes a difference!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Bank Account Details */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center mb-6">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary">Bank Account Details</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Account Name</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-primary">{bankDetails.accountName}</p>
                    <button
                      onClick={() => copyToClipboard(bankDetails.accountName, 'accountName')}
                      className="ml-2 p-2 hover:bg-gray-200 rounded transition-colors"
                      title="Copy"
                    >
                      {copied === 'accountName' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Account Number</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-primary font-mono">{bankDetails.accountNumber}</p>
                    <button
                      onClick={() => copyToClipboard(bankDetails.accountNumber, 'accountNumber')}
                      className="ml-2 p-2 hover:bg-gray-200 rounded transition-colors"
                      title="Copy"
                    >
                      {copied === 'accountNumber' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">IFSC Code</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-primary font-mono">{bankDetails.ifscCode}</p>
                    <button
                      onClick={() => copyToClipboard(bankDetails.ifscCode, 'ifscCode')}
                      className="ml-2 p-2 hover:bg-gray-200 rounded transition-colors"
                      title="Copy"
                    >
                      {copied === 'ifscCode' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Bank Name</p>
                  <p className="text-lg font-semibold text-primary">{bankDetails.bankName}</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Branch</p>
                  <p className="text-lg font-semibold text-primary">{bankDetails.branch}</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-accent-yellow/10 border border-accent-yellow/30 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> After making a donation, please share the transaction details with us 
                  at <a href="mailto:info@sabkashahyoggafoundation.org" className="text-primary font-semibold hover:underline">info@sabkashahyoggafoundation.org</a> 
                  for our records and to receive a receipt.
                </p>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center mb-6">
                <div className="bg-primary/10 p-3 rounded-full mr-4">
                  <QrCode className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-primary">Scan to Donate</h3>
              </div>
              
              <div className="flex flex-col items-center">
                {/* QR Code Placeholder */}
                <div className="w-64 h-64 bg-gray-100 border-4 border-primary rounded-lg flex items-center justify-center mb-6">
                  <div className="text-center">
                    <QrCode className="h-32 w-32 text-primary/30 mx-auto mb-4" />
                    <p className="text-sm text-gray-500 font-semibold">QR Code</p>
                    <p className="text-xs text-gray-400 mt-2">Scan with UPI App</p>
                  </div>
                </div>

                <div className="w-full bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-gray-600 mb-2">UPI ID</p>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-primary font-mono">sabkashahyogga@upi</p>
                    <button
                      onClick={() => copyToClipboard('sabkashahyogga@upi', 'upi')}
                      className="ml-2 p-2 hover:bg-gray-200 rounded transition-colors"
                      title="Copy"
                    >
                      {copied === 'upi' ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <div className="flex items-center p-3 bg-accent-yellow/10 rounded-lg">
                    <CreditCard className="h-5 w-5 text-accent-yellow mr-3" />
                    <p className="text-sm text-gray-700">Google Pay, PhonePe, Paytm</p>
                  </div>
                  <div className="flex items-center p-3 bg-accent-yellow/10 rounded-lg">
                    <CreditCard className="h-5 w-5 text-accent-yellow mr-3" />
                    <p className="text-sm text-gray-700">BHIM UPI & All UPI Apps</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Message */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">Your Donation Makes a Difference</h3>
            <div className="grid md:grid-cols-3 gap-6 text-white/90">
              <div>
                <p className="text-3xl font-bold text-accent-yellow mb-2">₹500</p>
                <p className="text-sm">Supports one student awareness session</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent-yellow mb-2">₹1000</p>
                <p className="text-sm">Plants 10 trees in our community</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent-yellow mb-2">₹5000</p>
                <p className="text-sm">Organizes one free medical camp</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationSection;
