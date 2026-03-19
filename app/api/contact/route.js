export async function POST(req) {
  try {
    const body = await req.json();
    const { name, company, email, phone, service, brief, budget } = body;

    // Basic validation
    if (!name || !email || !brief) {
      return Response.json(
        { error: 'Name, email, and project brief are required.' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    // Format email body
    const emailBody = `
NEW LEAD — NexGen Media TX
===========================
Name: ${name}
Company: ${company || 'Not provided'}
Email: ${email}
Phone: ${phone || 'Not provided'}
Service Interest: ${service || 'Not specified'}
Budget Range: ${budget || 'Not specified'}

Project Brief:
${brief}

---
Submitted via nexgenmediatx.com contact form
    `.trim();

    // Log submission in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Contact form submission:');
      console.log(emailBody);
    }

    // In production: integrate with your email service (Resend, SendGrid, etc.)
    // Example with Resend (add RESEND_API_KEY to .env.local):
    //
    // const { Resend } = await import('resend');
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'noreply@nexgenmediatx.com',
    //   to: 'gussanchez@nexgenmediatx.com',
    //   subject: `New Lead: ${name} — ${service || 'General Inquiry'}`,
    //   text: emailBody,
    //   replyTo: email,
    // });

    // For now, respond with success (add email integration above for production)
    return Response.json({
      success: true,
      message: 'Your message has been received. We\'ll be in touch within 1 business day.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { error: 'Internal server error. Please email us directly.' },
      { status: 500 }
    );
  }
}
