import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Email không hợp lệ' }, { status: 400 });
    }

    // TODO: Implement email sending
    // For now, just log
    console.log('Contact form submission:', { name, email, subject, message });

    // Example with Resend:
    /*
    const { Resend } = require('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'contact@yourdomain.com',
      to: process.env.ADMIN_EMAIL || 'admin@legalhub.vn',
      subject: `Liên hệ từ ${name}: ${subject || 'Không có chủ đề'}`,
      html: `
        <h2>Liên hệ mới từ website</h2>
        <p><strong>Tên:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Chủ đề:</strong> ${subject || 'Không có'}</p>
        <p><strong>Nội dung:</strong></p>
        <p>${message}</p>
      `,
    });
    */

    return NextResponse.json({
      message: 'Gửi thành công! Chúng tôi sẽ phản hồi sớm nhất có thể.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}
