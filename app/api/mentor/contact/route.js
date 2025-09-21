import { NextResponse } from 'next/server';

// Mock database for contact messages
let contactMessages = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      mentorId,
      studentName,
      studentEmail,
      subject,
      message,
      preferredContactMethod,
      urgency
    } = body;

    // Basic validation
    if (!mentorId || !studentName || !studentEmail || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(studentEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create contact message
    const contactMessage = {
      id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      mentorId,
      studentName,
      studentEmail,
      subject,
      message,
      preferredContactMethod: preferredContactMethod || 'email',
      urgency: urgency || 'normal',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Store contact message
    contactMessages.push(contactMessage);

    // In a real app, you would:
    // 1. Store in database
    // 2. Send notification email to mentor
    // 3. Send confirmation email to student
    // 4. Create notification in mentor dashboard

    return NextResponse.json(
      {
        message: 'Contact message sent successfully',
        contactId: contactMessage.id,
        status: 'pending'
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Contact mentor error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const mentorId = searchParams.get('mentorId');
    const status = searchParams.get('status');

    let filteredMessages = contactMessages;

    // Filter by mentor ID if provided
    if (mentorId) {
      filteredMessages = filteredMessages.filter(msg => msg.mentorId === mentorId);
    }

    // Filter by status if provided
    if (status) {
      filteredMessages = filteredMessages.filter(msg => msg.status === status);
    }

    // Sort by creation date (newest first)
    filteredMessages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return NextResponse.json({
      messages: filteredMessages,
      total: filteredMessages.length
    });

  } catch (error) {
    console.error('Get contact messages error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { messageId, status, mentorResponse } = body;

    if (!messageId) {
      return NextResponse.json(
        { error: 'Message ID is required' },
        { status: 400 }
      );
    }

    // Find message by ID
    const messageIndex = contactMessages.findIndex(msg => msg.id === messageId);
    
    if (messageIndex === -1) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      );
    }

    // Update message
    contactMessages[messageIndex] = {
      ...contactMessages[messageIndex],
      status: status || contactMessages[messageIndex].status,
      mentorResponse: mentorResponse || contactMessages[messageIndex].mentorResponse,
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      message: 'Message updated successfully',
      contactMessage: contactMessages[messageIndex]
    });

  } catch (error) {
    console.error('Update contact message error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}




