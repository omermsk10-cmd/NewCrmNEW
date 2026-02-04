const MAKE_WEBHOOK_URL = 'https://hook.us2.make.com/xmgosutc7sywyytfxuvwtgcd8cbeo191';

interface WebhookLeadData {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company: string;
  job_title: string;
  zip_code?: string;
  service_type?: string;
  address?: string;
  booking_date?: string;
  booking_time?: string;
  lead_source?: string;
  source: string;
  status: string;
  created_at: string;
}

export async function sendLeadToMake(leadData: WebhookLeadData): Promise<void> {
  try {
    await fetch(MAKE_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...leadData,
        app_url: typeof window !== 'undefined' ? window.location.origin : '',
      }),
    });
  } catch (error) {
    console.error('Failed to send lead to Make.com:', error);
  }
}
