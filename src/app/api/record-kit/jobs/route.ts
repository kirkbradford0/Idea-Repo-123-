import { NextRequest, NextResponse } from 'next/server';
import { MOCK_JOBS } from '@/lib/mockData';
import { Job } from '@/lib/types';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get('state') ?? 'ALL';
  const offense_type = searchParams.get('offense_type') ?? 'all';
  const fm_score_min = parseInt(searchParams.get('fm_score_min') ?? '0', 10);

  // In production: query Supabase record_kit_jobs table with these filters.
  // For standalone demo: filter in-memory.
  let jobs: Job[] = [...MOCK_JOBS];

  if (state !== 'ALL') {
    jobs = jobs.filter((j) => j.state === state || j.state === 'ALL');
  }

  if (offense_type !== 'all') {
    jobs = jobs.filter((j) => j.offense_types_allowed.includes(offense_type));
  }

  // fm_score_min from user: only show jobs user could qualify for (score_minimum <= user_score)
  if (fm_score_min > 0) {
    jobs = jobs.filter((j) => j.fm_score_minimum <= fm_score_min);
  }

  // Sort: ban-the-box first, then by fm_score_minimum ascending
  jobs.sort((a, b) => {
    if (a.ban_the_box && !b.ban_the_box) return -1;
    if (!a.ban_the_box && b.ban_the_box) return 1;
    return a.fm_score_minimum - b.fm_score_minimum;
  });

  return NextResponse.json({ jobs, total: jobs.length });
}
