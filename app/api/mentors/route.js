import { NextResponse } from 'next/server';
import connectdb from '@/config/ConnectDb';
import Mentor from '@/model/mentor';

export async function GET(request) {
  try {
    await connectdb();
    
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const expertise = searchParams.get('expertise') || '';
    const experience = searchParams.get('experience') || '';
    const availability = searchParams.get('availability') || '';
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;

    // Build filter query
    let filter = { isActive: true };

    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { position: { $regex: search, $options: 'i' } },
        { expertise: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    if (expertise) {
      filter.expertise = { $in: [expertise] };
    }

    if (experience) {
      filter.experience = experience;
    }

    if (availability) {
      filter.availability = availability;
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Fetch mentors
    const mentors = await Mentor.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Get total count for pagination
    const total = await Mentor.countDocuments(filter);

    return NextResponse.json({
      mentors: mentors.map(mentor => ({
        id: mentor._id,
        firstName: mentor.firstName,
        lastName: mentor.lastName,
        email: mentor.email,
        phone: mentor.phone,
        company: mentor.company,
        position: mentor.position,
        experience: mentor.experience,
        expertise: mentor.expertise,
        location: mentor.location,
        bio: mentor.bio,
        linkedin: mentor.linkedin,
        website: mentor.website,
        availability: mentor.availability,
        languages: mentor.languages,
        hourlyRate: mentor.hourlyRate,
        timezone: mentor.timezone,
        rating: mentor.rating,
        totalSessions: mentor.totalSessions,
        isOnline: mentor.isOnline,
        isVerified: mentor.isVerified,
        createdAt: mentor.createdAt
      })),
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalMentors: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Fetch mentors error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
