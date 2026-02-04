"use client";

import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { InvoiceTemplate } from '../components/InvoiceTemplate';
import { QuoteTemplate } from '../components/QuoteTemplate';
import type { Invoice, Quote, BusinessProfile } from '../types';

declare const html2canvas: any;
declare const jspdf: { jsPDF: any };

async function convertImagesToBase64(element: HTMLElement): Promise<void> {
  const images = element.querySelectorAll('img');
  const promises = Array.from(images).map(async (img) => {
    if (!img.src || img.src.startsWith('data:')) return;

    try {
      const response = await fetch(img.src);
      const blob = await response.blob();
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });
      img.src = base64;
    } catch (err) {
      console.warn('Could not convert image to base64:', err.src);
    }
  });

  await Promise.all(promises);
}

export async function generateInvoicePDF(
  invoice: Invoice,
  businessProfile: BusinessProfile | null,
  filename: string
) {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  document.body.appendChild(container);

  try {
    const root = createRoot(container);

    await new Promise<void>((resolve) => {
      root.render(createElement(InvoiceTemplate, { invoice, businessProfile }));
      setTimeout(() => resolve(), 100);
    });

    await convertImagesToBase64(container);
    await new Promise(resolve => setTimeout(resolve, 200));

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 800,
      windowWidth: 800,
    });

    root.unmount();
    document.body.removeChild(container);

    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    if (container.parentNode) {
      document.body.removeChild(container);
    }
    throw error;
  }
}

export async function generateQuotePDF(
  quote: Quote,
  businessProfile: BusinessProfile | null,
  filename: string
) {
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.left = '-9999px';
  container.style.top = '0';
  container.style.width = '800px';
  document.body.appendChild(container);

  try {
    const root = createRoot(container);

    await new Promise<void>((resolve) => {
      root.render(createElement(QuoteTemplate, { quote, businessProfile }));
      setTimeout(() => resolve(), 100);
    });

    await convertImagesToBase64(container);
    await new Promise(resolve => setTimeout(resolve, 200));

    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: 800,
      windowWidth: 800,
    });

    root.unmount();
    document.body.removeChild(container);

    const imgData = canvas.toDataURL('image/png');
    const { jsPDF } = jspdf;
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= 297;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= 297;
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    if (container.parentNode) {
      document.body.removeChild(container);
    }
    throw error;
  }
}
