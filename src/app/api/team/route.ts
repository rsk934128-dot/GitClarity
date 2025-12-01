import { NextResponse, type NextRequest } from 'next/server';
import { getSessionFromRequest } from '@/lib/session';
import { db } from '@/lib/firebase-admin';
import type { Team, User } from '@/lib/types';

export async function GET(req: NextRequest) {
  const user = await getSessionFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Find team where the user is a member
    const teamSnapshot = await db.collection('teams').where('members', 'array-contains', user.id).limit(1).get();

    if (teamSnapshot.empty) {
      // As a fallback, check if they are an owner of any team (in case members array is not populated)
      const ownerTeamSnapshot = await db.collection('teams').where('ownerId', '==', user.id).limit(1).get();
      if (ownerTeamSnapshot.empty) {
        return NextResponse.json({ error: 'Team not found' }, { status: 404 });
      }
      const teamDoc = ownerTeamSnapshot.docs[0];
      const teamData = teamDoc.data() as Team;
      
      // Ensure current user is in members list if they are the owner
      if (!teamData.members.includes(user.id)) {
        await teamDoc.ref.update({ members: [...teamData.members, user.id] });
        teamData.members.push(user.id);
      }
       const membersDetails = await getMembersDetails(teamData.members);
      return NextResponse.json({ ...teamData, id: teamDoc.id, members: membersDetails });
    }

    const teamDoc = teamSnapshot.docs[0];
    const teamData = teamDoc.data() as Team;

    const membersDetails = await getMembersDetails(teamData.members);

    return NextResponse.json({ ...teamData, id: teamDoc.id, members: membersDetails });

  } catch (error) {
    console.error('Error fetching team:', error);
    return NextResponse.json({ error: 'Failed to fetch team data' }, { status: 500 });
  }
}

async function getMembersDetails(memberIds: string[]): Promise<User[]> {
    if (!memberIds || memberIds.length === 0) {
        return [];
    }
    const usersRef = db.collection('users');
    const userDocs = await usersRef.where('id', 'in', memberIds).get();
    
    const usersMap = new Map<string, User>();
    userDocs.forEach(doc => {
        const userData = doc.data() as User;
        usersMap.set(userData.id, userData);
    });

    // return in the same order as memberIds
    return memberIds.map(id => usersMap.get(id)).filter((user): user is User => !!user);
}
