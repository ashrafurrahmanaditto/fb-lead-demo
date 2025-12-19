// Supabase Edge Function for Facebook Lead Webhook
// Deploy to: supabase functions deploy facebook-webhook

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// CORS headers for responses
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Verify Facebook webhook signature (SHA256)
async function verifySignature(
    payload: string,
    signature: string | null,
    appSecret: string
): Promise<boolean> {
    if (!signature) {
        console.error('No signature provided');
        return false;
    }

    // Extract the sha256 hash from the signature (format: sha256=xxxxx)
    const signatureParts = signature.split('=');
    if (signatureParts.length !== 2 || signatureParts[0] !== 'sha256') {
        console.error('Invalid signature format');
        return false;
    }

    const providedHash = signatureParts[1];

    // Compute expected HMAC SHA256
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        encoder.encode(appSecret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );

    const signatureBuffer = await crypto.subtle.sign(
        'HMAC',
        key,
        encoder.encode(payload)
    );

    // Convert to hex string
    const expectedHash = Array.from(new Uint8Array(signatureBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

    return providedHash === expectedHash;
}

// Parse Facebook lead data
interface FacebookLeadData {
    name: string;
    phone: string;
    facebook_lead_id: string;
}

function parseLeadData(entry: any): FacebookLeadData | null {
    try {
        const leadgenId = entry?.changes?.[0]?.value?.leadgen_id;
        const fieldData = entry?.changes?.[0]?.value?.field_data || [];

        let name = '';
        let phone = '';

        for (const field of fieldData) {
            if (field.name === 'full_name' || field.name === 'name') {
                name = field.values?.[0] || '';
            }
            if (field.name === 'phone_number' || field.name === 'phone') {
                phone = field.values?.[0] || '';
            }
        }

        // Clean phone number
        phone = phone.replace(/\D/g, '');
        if (phone.startsWith('88')) {
            phone = phone.slice(2);
        }

        if (!name && !phone) {
            console.log('No name or phone found in lead data');
            return null;
        }

        return {
            name: name || 'Unknown',
            phone: phone || '',
            facebook_lead_id: leadgenId || '',
        };
    } catch (error) {
        console.error('Error parsing lead data:', error);
        return null;
    }
}

Deno.serve(async (req: Request) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(req.url);

    // GET request - Facebook webhook verification
    if (req.method === 'GET') {
        const mode = url.searchParams.get('hub.mode');
        const token = url.searchParams.get('hub.verify_token');
        const challenge = url.searchParams.get('hub.challenge');

        const VERIFY_TOKEN = Deno.env.get('FACEBOOK_VERIFY_TOKEN') || 'your-verify-token';

        console.log('Webhook verification request:', { mode, token, challenge });

        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('Webhook verified successfully');
            return new Response(challenge, {
                status: 200,
                headers: { ...corsHeaders, 'Content-Type': 'text/plain' },
            });
        } else {
            console.error('Webhook verification failed');
            return new Response('Forbidden', { status: 403, headers: corsHeaders });
        }
    }

    // POST request - Handle incoming leads
    if (req.method === 'POST') {
        try {
            const APP_SECRET = Deno.env.get('FACEBOOK_APP_SECRET');
            const signature = req.headers.get('X-Hub-Signature-256');
            const rawBody = await req.text();

            console.log('Received webhook POST');
            console.log('Signature:', signature);

            // Verify signature if APP_SECRET is configured
            if (APP_SECRET) {
                const isValid = await verifySignature(rawBody, signature, APP_SECRET);
                if (!isValid) {
                    console.error('Invalid signature');
                    return new Response('Invalid signature', { status: 401, headers: corsHeaders });
                }
                console.log('Signature verified');
            } else {
                console.warn('APP_SECRET not configured, skipping signature verification');
            }

            // Parse the body
            const body = JSON.parse(rawBody);
            console.log('Webhook payload:', JSON.stringify(body, null, 2));

            // Initialize Supabase client
            const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
            const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
            const supabase = createClient(supabaseUrl, supabaseServiceKey);

            // Process each entry
            const entries = body.entry || [];
            const insertedLeads = [];

            for (const entry of entries) {
                const leadData = parseLeadData(entry);

                if (leadData) {
                    console.log('Inserting lead:', leadData);

                    const { data, error } = await supabase
                        .from('leads')
                        .insert([
                            {
                                name: leadData.name,
                                phone: leadData.phone,
                                status: 'new',
                                source: 'facebook_form',
                                facebook_lead_id: leadData.facebook_lead_id,
                                notes: null,
                                sale_amount: null,
                            },
                        ])
                        .select()
                        .single();

                    if (error) {
                        console.error('Error inserting lead:', error);
                    } else {
                        console.log('Lead inserted successfully:', data);
                        insertedLeads.push(data);
                    }
                }
            }

            return new Response(
                JSON.stringify({
                    success: true,
                    message: `Processed ${insertedLeads.length} leads`,
                    leads: insertedLeads,
                }),
                {
                    status: 200,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                }
            );
        } catch (error) {
            console.error('Error processing webhook:', error);
            return new Response(
                JSON.stringify({ success: false, error: String(error) }),
                {
                    status: 500,
                    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                }
            );
        }
    }

    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
});
