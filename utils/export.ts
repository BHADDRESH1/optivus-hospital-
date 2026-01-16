import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { Equipment } from '../types';

// PDF Export
export const exportToPDF = (data: {
  title: string;
  complianceScore: number;
  downtimeReduction: number;
  hospitalId?: string;
  generatedDate?: string;
}) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;

  // Header
  doc.setFillColor(37, 99, 235); // Blue
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('OPTIVUS', 20, 20);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Hospital Maintenance System', 20, 28);

  yPosition = 40;

  // Title
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(data.title, 20, yPosition);
  yPosition += 10;

  // Date and Hospital ID
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const date = data.generatedDate || new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  doc.text(`Generated: ${date}`, 20, yPosition);
  if (data.hospitalId) {
    doc.text(`Hospital ID: ${data.hospitalId}`, pageWidth - 20, yPosition, { align: 'right' });
  }
  yPosition += 15;

  // Compliance Score Section
  doc.setFillColor(16, 185, 129); // Green
  doc.rect(20, yPosition, pageWidth - 40, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Maintenance Compliance Score', 30, yPosition + 10);
  
  doc.setFontSize(32);
  doc.text(`${data.complianceScore}%`, 30, yPosition + 30);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Hospital-wide Adherence', 30, yPosition + 37);
  
  yPosition += 50;

  // Downtime Reduction Section
  doc.setFillColor(59, 130, 246); // Blue
  doc.rect(20, yPosition, pageWidth - 40, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Downtime Cost Analysis', 30, yPosition + 10);
  
  doc.setFontSize(32);
  doc.text(`${data.downtimeReduction}%`, 30, yPosition + 30);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Reduction in unexpected failures', 30, yPosition + 37);
  
  yPosition += 50;

  // Footer
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('© 2024 OPTIVUS Systems. Medical Grade Security.', pageWidth / 2, pageHeight - 10, { align: 'center' });

  // Save the PDF
  const fileName = `OPTIVUS_Report_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
};

// Excel Export
export const exportToExcel = (data: {
  complianceScore: number;
  downtimeReduction: number;
  hospitalId?: string;
  generatedDate?: string;
}) => {
  // Create workbook
  const workbook = XLSX.utils.book_new();

  // Summary Sheet
  const summaryData = [
    ['OPTIVUS - Hospital Maintenance System Report'],
    [''],
    ['Generated Date', data.generatedDate || new Date().toLocaleDateString()],
    ['Hospital ID', data.hospitalId || 'HOSP-NY-001'],
    [''],
    ['Key Metrics'],
    [''],
    ['Metric', 'Value'],
    ['Maintenance Compliance Score', `${data.complianceScore}%`],
    ['Hospital-wide Adherence', 'Yes'],
    ['Downtime Cost Analysis', `${data.downtimeReduction}%`],
    ['Reduction in unexpected failures', 'Yes'],
    [''],
    ['Report Details'],
    [''],
    ['This report contains system-wide maintenance compliance and performance metrics.'],
    ['The compliance score reflects the percentage of scheduled maintenance tasks completed on time.'],
    ['The downtime reduction shows the improvement in equipment reliability over the reporting period.'],
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  
  // Set column widths
  summarySheet['!cols'] = [
    { wch: 35 },
    { wch: 25 },
  ];

  // Add summary sheet to workbook
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

  // Metrics Sheet
  const metricsData = [
    ['Metric', 'Value', 'Status'],
    ['Maintenance Compliance Score', `${data.complianceScore}%`, data.complianceScore >= 90 ? 'Excellent' : data.complianceScore >= 75 ? 'Good' : 'Needs Improvement'],
    ['Downtime Reduction', `${data.downtimeReduction}%`, data.downtimeReduction > 0 ? 'Positive' : 'Negative'],
    ['Hospital-wide Adherence', 'Active', 'Compliant'],
    ['System Status', 'Operational', 'Normal'],
  ];

  const metricsSheet = XLSX.utils.aoa_to_sheet(metricsData);
  metricsSheet['!cols'] = [
    { wch: 30 },
    { wch: 20 },
    { wch: 20 },
  ];

  XLSX.utils.book_append_sheet(workbook, metricsSheet, 'Metrics');

  // Save the Excel file
  const fileName = `OPTIVUS_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};

// Equipment PDF Export
export const exportEquipmentToPDF = (equipment: Equipment[]) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;
  const lineHeight = 7;
  const margin = 20;
  const maxY = pageHeight - 20;

  // Header
  doc.setFillColor(37, 99, 235); // Blue
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('OPTIVUS', margin, 20);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Equipment Inventory Report', margin, 28);

  yPosition = 40;

  // Title
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Equipment Inventory', margin, yPosition);
  yPosition += 10;

  // Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  doc.text(`Generated: ${date}`, margin, yPosition);
  doc.text(`Total Equipment: ${equipment.length}`, pageWidth - margin, yPosition, { align: 'right' });
  yPosition += 15;

  // Table Header
  doc.setFillColor(241, 245, 249); // Light gray
  doc.rect(margin, yPosition - 5, pageWidth - (margin * 2), 8, 'F');
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('ID', margin + 2, yPosition);
  doc.text('Name', margin + 25, yPosition);
  doc.text('Department', margin + 80, yPosition);
  doc.text('Status', margin + 120, yPosition);
  doc.text('Next Service', margin + 150, yPosition);
  yPosition += 10;

  // Table Rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  
  equipment.forEach((item, index) => {
    // Check if we need a new page
    if (yPosition > maxY - 15) {
      doc.addPage();
      yPosition = 20;
      
      // Repeat header on new page
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, yPosition - 5, pageWidth - (margin * 2), 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.text('ID', margin + 2, yPosition);
      doc.text('Name', margin + 25, yPosition);
      doc.text('Department', margin + 80, yPosition);
      doc.text('Status', margin + 120, yPosition);
      doc.text('Next Service', margin + 150, yPosition);
      yPosition += 10;
      doc.setFont('helvetica', 'normal');
    }

    // Row data
    doc.text(item.id, margin + 2, yPosition);
    doc.text(item.name.length > 25 ? item.name.substring(0, 22) + '...' : item.name, margin + 25, yPosition);
    doc.text(item.department, margin + 80, yPosition);
    doc.text(item.status, margin + 120, yPosition);
    doc.text(item.nextServiceDate, margin + 150, yPosition);
    yPosition += lineHeight;
  });

  // Footer
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('© 2024 OPTIVUS Systems. Medical Grade Security.', pageWidth / 2, pageHeight - 10, { align: 'center' });

  // Save the PDF
  const fileName = `OPTIVUS_Equipment_Inventory_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
};

// Equipment Excel Export
export const exportEquipmentToExcel = (equipment: Equipment[]) => {
  // Create workbook
  const workbook = XLSX.utils.book_new();

  // Equipment Data Sheet
  const equipmentData = [
    ['ID', 'Name', 'Model', 'Serial', 'Department', 'Location', 'Vendor', 'Status', 'Technician', 'Next Service Date', 'Purchase Date', 'Purchase Cost', 'Warranty Expiry', 'Life Expectancy'],
    ...equipment.map(item => [
      item.id,
      item.name,
      item.model || '',
      item.serial || '',
      item.department,
      item.location,
      item.vendor,
      item.status,
      item.technician || '',
      item.nextServiceDate,
      item.purchaseDate || '',
      item.purchaseCost || '',
      item.warrantyExpiry || '',
      item.lifeExpectancy || ''
    ])
  ];

  const equipmentSheet = XLSX.utils.aoa_to_sheet(equipmentData);
  
  // Set column widths
  equipmentSheet['!cols'] = [
    { wch: 12 }, // ID
    { wch: 25 }, // Name
    { wch: 18 }, // Model
    { wch: 15 }, // Serial
    { wch: 15 }, // Department
    { wch: 15 }, // Location
    { wch: 20 }, // Vendor
    { wch: 12 }, // Status
    { wch: 18 }, // Technician
    { wch: 18 }, // Next Service Date
    { wch: 15 }, // Purchase Date
    { wch: 15 }, // Purchase Cost
    { wch: 15 }, // Warranty Expiry
    { wch: 15 }, // Life Expectancy
  ];

  // Style header row
  const headerRange = XLSX.utils.decode_range(equipmentSheet['!ref'] || 'A1');
  for (let col = headerRange.s.c; col <= headerRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (!equipmentSheet[cellAddress]) continue;
    equipmentSheet[cellAddress].s = {
      font: { bold: true },
      fill: { fgColor: { rgb: "F1F5F9" } },
      alignment: { horizontal: "center" }
    };
  }

  XLSX.utils.book_append_sheet(workbook, equipmentSheet, 'Equipment');

  // Summary Sheet
  const statusCounts = equipment.reduce((acc, item) => {
    acc[item.status] = (acc[item.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const departmentCounts = equipment.reduce((acc, item) => {
    acc[item.department] = (acc[item.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const summaryData = [
    ['OPTIVUS - Equipment Inventory Summary'],
    [''],
    ['Generated Date', new Date().toLocaleDateString()],
    ['Total Equipment', equipment.length],
    [''],
    ['Status Distribution'],
    ['Status', 'Count'],
    ...Object.entries(statusCounts).map(([status, count]) => [status, count]),
    [''],
    ['Department Distribution'],
    ['Department', 'Count'],
    ...Object.entries(departmentCounts).map(([dept, count]) => [dept, count]),
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  summarySheet['!cols'] = [
    { wch: 30 },
    { wch: 15 },
  ];

  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

  // Save the Excel file
  const fileName = `OPTIVUS_Equipment_Inventory_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};

// Vendor interface
interface Vendor {
  id: number;
  name: string;
  contact: string;
  phone: string;
  email: string;
  equipment: number;
}

// Vendor PDF Export
export const exportVendorsToPDF = (vendors: Vendor[]) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let yPosition = 20;
  const lineHeight = 7;
  const margin = 20;
  const maxY = pageHeight - 20;

  // Header
  doc.setFillColor(37, 99, 235); // Blue
  doc.rect(0, 0, pageWidth, 30, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('OPTIVUS', margin, 20);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Vendor Partners Report', margin, 28);

  yPosition = 40;

  // Title
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Vendor Partners', margin, yPosition);
  yPosition += 10;

  // Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  doc.text(`Generated: ${date}`, margin, yPosition);
  doc.text(`Total Vendors: ${vendors.length}`, pageWidth - margin, yPosition, { align: 'right' });
  yPosition += 15;

  // Table Header
  doc.setFillColor(241, 245, 249); // Light gray
  doc.rect(margin, yPosition - 5, pageWidth - (margin * 2), 8, 'F');
  
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);
  doc.text('Vendor Name', margin + 2, yPosition);
  doc.text('Contact Person', margin + 50, yPosition);
  doc.text('Phone', margin + 100, yPosition);
  doc.text('Email', margin + 140, yPosition);
  doc.text('Equipment', margin + 170, yPosition);
  yPosition += 10;

  // Table Rows
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  
  vendors.forEach((vendor) => {
    if (yPosition > maxY - 15) {
      doc.addPage();
      yPosition = 20;
      
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, yPosition - 5, pageWidth - (margin * 2), 8, 'F');
      doc.setFont('helvetica', 'bold');
      doc.text('Vendor Name', margin + 2, yPosition);
      doc.text('Contact Person', margin + 50, yPosition);
      doc.text('Phone', margin + 100, yPosition);
      doc.text('Email', margin + 140, yPosition);
      doc.text('Equipment', margin + 170, yPosition);
      yPosition += 10;
      doc.setFont('helvetica', 'normal');
    }

    doc.text(vendor.name, margin + 2, yPosition);
    doc.text(vendor.contact, margin + 50, yPosition);
    doc.text(vendor.phone, margin + 100, yPosition);
    doc.text(vendor.email.length > 20 ? vendor.email.substring(0, 17) + '...' : vendor.email, margin + 140, yPosition);
    doc.text(`${vendor.equipment} Units`, margin + 170, yPosition);
    yPosition += lineHeight;
  });

  // Footer
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(8);
  doc.text('© 2024 OPTIVUS Systems. Medical Grade Security.', pageWidth / 2, pageHeight - 10, { align: 'center' });

  const fileName = `OPTIVUS_Vendors_${new Date().toISOString().split('T')[0]}.pdf`;
  doc.save(fileName);
};

// Vendor Excel Export
export const exportVendorsToExcel = (vendors: Vendor[]) => {
  const workbook = XLSX.utils.book_new();

  const vendorData = [
    ['Vendor Name', 'Contact Person', 'Phone', 'Email', 'Active Equipment'],
    ...vendors.map(vendor => [
      vendor.name,
      vendor.contact,
      vendor.phone,
      vendor.email,
      vendor.equipment
    ])
  ];

  const vendorSheet = XLSX.utils.aoa_to_sheet(vendorData);
  
  vendorSheet['!cols'] = [
    { wch: 20 }, // Vendor Name
    { wch: 18 }, // Contact Person
    { wch: 18 }, // Phone
    { wch: 25 }, // Email
    { wch: 15 }, // Equipment
  ];

  const headerRange = XLSX.utils.decode_range(vendorSheet['!ref'] || 'A1');
  for (let col = headerRange.s.c; col <= headerRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (!vendorSheet[cellAddress]) continue;
    vendorSheet[cellAddress].s = {
      font: { bold: true },
      fill: { fgColor: { rgb: "F1F5F9" } },
      alignment: { horizontal: "center" }
    };
  }

  XLSX.utils.book_append_sheet(workbook, vendorSheet, 'Vendors');

  const fileName = `OPTIVUS_Vendors_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(workbook, fileName);
};

