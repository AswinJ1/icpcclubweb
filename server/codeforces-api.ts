import fetch from 'node-fetch';

export interface CodeforcesApiUser {
  handle: string;
  email?: string;
  vkId?: string;
  openId?: string;
  firstName?: string;
  lastName?: string;
  country?: string;
  city?: string;
  organization?: string;
  contribution: number;
  rank: string;
  rating: number;
  maxRank: string;
  maxRating: number;
  lastOnlineTimeSeconds: number;
  registrationTimeSeconds: number;
  friendOfCount: number;
  avatar: string;
  titlePhoto: string;
}

export interface CodeforcesApiResponse<T> {
  status: 'OK' | 'FAILED';
  comment?: string;
  result: T;
}

export interface CodeforcesContest {
  id: number;
  name: string;
  type: string;
  phase: string;
  frozen: boolean;
  durationSeconds: number;
  startTimeSeconds?: number;
  relativeTimeSeconds?: number;
  preparedBy?: string;
  websiteUrl?: string;
  description?: string;
  difficulty?: number;
  kind?: string;
  icpcRegion?: string;
  country?: string;
  city?: string;
  season?: string;
}

class CodeforcesAPI {
  private baseUrl = 'https://codeforces.com/api';

  async getUserInfo(handles: string[]): Promise<CodeforcesApiUser[]> {
    try {
      const handlesList = handles.join(';');
      const response = await fetch(`${this.baseUrl}/user.info?handles=${handlesList}`);
      const data = await response.json() as CodeforcesApiResponse<CodeforcesApiUser[]>;
      
      if (data.status === 'OK') {
        return data.result;
      } else {
        console.error('Codeforces API Error:', data.comment);
        return [];
      }
    } catch (error) {
      console.error('Error fetching Codeforces user info:', error);
      return [];
    }
  }

  async getContestList(): Promise<CodeforcesContest[]> {
    try {
      const response = await fetch(`${this.baseUrl}/contest.list`);
      const data = await response.json() as CodeforcesApiResponse<CodeforcesContest[]>;
      
      if (data.status === 'OK') {
        return data.result.filter(contest => 
          contest.phase === 'BEFORE' || contest.phase === 'CODING'
        );
      } else {
        console.error('Codeforces API Error:', data.comment);
        return [];
      }
    } catch (error) {
      console.error('Error fetching Codeforces contests:', error);
      return [];
    }
  }

  async getUserRating(handle: string) {
    try {
      const response = await fetch(`${this.baseUrl}/user.rating?handle=${handle}`);
      const data = await response.json() as CodeforcesApiResponse<any[]>;
      
      if (data.status === 'OK' && data.result.length > 0) {
        const latest = data.result[data.result.length - 1];
        return {
          rating: latest.newRating,
          maxRating: Math.max(...data.result.map((r: any) => r.newRating)),
          contestsParticipated: data.result.length
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching user rating:', error);
      return null;
    }
  }
}

export const codeforcesAPI = new CodeforcesAPI();