import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { QrCode, CheckCircle, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

interface QRCodeApprovalProps {
  taskId: string;
  qrCode: string;
  onApprovalComplete: () => void;
  userRole: 'citizen' | 'agency';
}

const QRCodeApproval: React.FC<QRCodeApprovalProps> = ({ 
  taskId, 
  qrCode, 
  onApprovalComplete,
  userRole 
}) => {
  const [isApproved, setIsApproved] = useState(false);
  const [scanCode, setScanCode] = useState('');

  const handleApproval = () => {
    setIsApproved(true);
    onApprovalComplete();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrCode);
  };

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (scanCode === qrCode) {
      handleApproval();
    } else {
      alert('Invalid QR code. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <QrCode className="mr-2" size={20} />
        QR Code Verification
      </h3>

      {userRole === 'citizen' ? (
        <div className="text-center">
          <div className="bg-gray-50 rounded-lg p-6 mb-4">
            <QRCode 
              value={qrCode} 
              size={200}
              className="mx-auto"
            />
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <p className="text-sm text-gray-600 mb-2">QR Code:</p>
            <div className="flex items-center justify-center space-x-2">
              <code className="bg-white px-2 py-1 rounded text-sm font-mono">
                {qrCode}
              </code>
              <button
                onClick={copyToClipboard}
                className="p-1 text-blue-600 hover:text-blue-700"
                title="Copy to clipboard"
              >
                <Copy size={16} />
              </button>
            </div>
          </div>

          <p className="text-sm text-gray-600">
            Show this QR code to the supervisor for task approval
          </p>

          {isApproved && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center justify-center">
              <CheckCircle className="text-green-600 mr-2" size={16} />
              <p className="text-green-700 font-medium">Task approved by supervisor!</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <p className="text-sm text-gray-600 mb-4">
            Scan or enter the citizen's QR code to approve task completion:
          </p>

          <form onSubmit={handleScanSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                QR Code
              </label>
              <input
                type="text"
                value={scanCode}
                onChange={(e) => setScanCode(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter QR code or scan"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Approve Task
            </button>
          </form>

          {isApproved && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
              <CheckCircle className="text-green-600 mr-2" size={16} />
              <p className="text-green-700 font-medium">Task approved successfully!</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

export default QRCodeApproval;
