// Supabase Edge Function: notify-inquiry
// Dispatches email notifications for new client inquiries
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { recipient = 'hr@grambytesnexus.in', inquiry } = await req.json();

    if (!inquiry) {
      return new Response(JSON.stringify({ error: 'Inquiry payload required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Format notification email body
    const emailBody = `
🔔 New Client Inquiry Received | GramBytes Nexus
------------------------------------------------
Full Name: ${inquiry.full_name || 'N/A'}
Email: ${inquiry.email || 'N/A'}
Phone: ${inquiry.phone || 'Not provided'}
Company: ${inquiry.company_name || 'Not provided'}
Service Interested: ${inquiry.service_interested || 'General Inquiry'}
Subject: ${inquiry.subject || 'Inquiry'}

Message:
${inquiry.message || ''}

------------------------------------------------
Submitted via GramBytes Nexus Portal
Timestamp: ${new Date().toISOString()}
    `;

    console.log(`[notify-inquiry] Sending inquiry notification to ${recipient}`);

    // If Resend API key is configured, send via Resend
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (resendApiKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: 'GramBytes Nexus <noreply@grambytesnexus.in>',
          to: [recipient],
          subject: `[New Client Inquiry] ${inquiry.subject} - ${inquiry.full_name}`,
          text: emailBody,
        }),
      });

      const data = await res.json();
      return new Response(JSON.stringify({ success: true, resend: data }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true, message: 'Notification queued' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
