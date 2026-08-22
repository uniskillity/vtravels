export function formatPKR(amount: number): string {
  if (isNaN(amount) || amount === null) return 'Rs. 0';
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
}

/**
 * Creates a WhatsApp click-to-chat URL with prefilled text
 * Number format: 923484511415
 */
export function buildWhatsAppUrl(message: string, phone = '923484511415'): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}
