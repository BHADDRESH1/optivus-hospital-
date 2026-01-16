import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useReactToPrint } from 'react-to-print';
import { X, Printer, Download } from 'lucide-react';
import { Button } from './ui';
import { Equipment } from '../types';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipment: Equipment | null;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose, equipment }) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: `QR_Code_${equipment?.id || 'Equipment'}`,
    onBeforeGetContent: () => {
      // Ensure the content is ready
      return Promise.resolve();
    },
    pageStyle: `
      @page {
        size: A4;
        margin: 15mm;
      }
      @media print {
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        body {
          margin: 0;
          padding: 0;
        }
        .no-print {
          display: none !important;
        }
      }
    `,
    onPrintError: (error) => {
      console.error('Print error:', error);
      alert('Failed to print. Please try again or use the download option.');
    },
  });

  const handleDownload = () => {
    if (!printRef.current) return;
    
    const svg = printRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');
      
      const downloadLink = document.createElement('a');
      downloadLink.download = `QR_Code_${equipment?.id || 'Equipment'}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  if (!isOpen || !equipment) return null;

  // QR Code data - includes equipment ID and basic info
  const qrData = JSON.stringify({
    id: equipment.id,
    name: equipment.name,
    model: equipment.model,
    serial: equipment.serial,
    department: equipment.department,
    location: equipment.location,
    type: 'equipment',
    system: 'OPTIVUS',
  });

  return (
    <>
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body * {
            visibility: hidden;
          }
          .print-content, .print-content * {
            visibility: visible;
          }
          .print-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center no-print">
          <h2 className="text-xl font-bold text-slate-800">Equipment QR Code</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Printable QR Code */}
          <div ref={printRef} className="print-content bg-white p-8 rounded-lg border-2 border-slate-200 print:p-4 print:border-0">
            <div className="text-center space-y-4">
              {/* Header */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 font-bold text-2xl text-blue-600 mb-2">
                  <span className="bg-blue-600 text-white rounded-lg px-2 py-0.5">OP</span>
                  TIVUS
                </div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Hospital Maintenance System</p>
              </div>

              {/* QR Code */}
              <div className="flex justify-center print:py-4">
                <div className="bg-white p-4 rounded-lg border-2 border-slate-300 print:border-black print:p-2">
                  <QRCodeSVG
                    value={qrData}
                    size={200}
                    level="H"
                    includeMargin={true}
                    fgColor="#000000"
                    bgColor="#FFFFFF"
                  />
                </div>
              </div>

              {/* Equipment Info */}
              <div className="space-y-2 pt-4 border-t border-slate-200">
                <h3 className="font-bold text-lg text-slate-800">{equipment.name}</h3>
                <div className="space-y-1 text-sm text-slate-600">
                  <p><strong>ID:</strong> {equipment.id}</p>
                  <p><strong>Model:</strong> {equipment.model}</p>
                  {equipment.serial && <p><strong>Serial:</strong> {equipment.serial}</p>}
                  <p><strong>Department:</strong> {equipment.department}</p>
                  <p><strong>Location:</strong> {equipment.location}</p>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs text-slate-500">
                  Scan this QR code to view equipment details in OPTIVUS
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  Generated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 no-print">
            <Button
              variant="outline"
              onClick={handleDownload}
              className="flex-1"
            >
              <Download size={16} className="mr-2" />
              Download PNG
            </Button>
            <Button
              onClick={() => {
                try {
                  handlePrint();
                } catch (error) {
                  console.error('Print error:', error);
                  alert('Failed to open print dialog. Please try again.');
                }
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              <Printer size={16} className="mr-2" />
              Print QR Code
            </Button>
          </div>

          <div className="text-center no-print">
            <Button
              variant="outline"
              onClick={onClose}
              className="w-full"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

