import { AuditCheckItem } from './website-seo';

export interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  reviews30Days: number;
  reviews90Days: number;
  responseRate: number; // percentage
  healthScore: number; // 0-100
}

export function evaluateReviews(userStats?: Partial<ReviewStats>): { checks: AuditCheckItem[]; stats: ReviewStats; score: number } {
  const checks: AuditCheckItem[] = [];

  const stats: ReviewStats = {
    totalReviews: userStats?.totalReviews ?? 48,
    averageRating: userStats?.averageRating ?? 4.8,
    reviews30Days: userStats?.reviews30Days ?? 6,
    reviews90Days: userStats?.reviews90Days ?? 18,
    responseRate: userStats?.responseRate ?? 85,
    healthScore: 0,
  };

  // Health Score Calculation
  // Rating (40%), Total Volume (25%), Velocity (20%), Response Rate (15%)
  const ratingScore = Math.min(100, Math.max(0, (stats.averageRating / 5.0) * 100));
  const volumeScore = Math.min(100, (stats.totalReviews / 50) * 100);
  const velocityScore = Math.min(100, (stats.reviews30Days / 5) * 100);
  const responseScore = stats.responseRate;

  const score = Math.round(
    ratingScore * 0.4 +
    volumeScore * 0.25 +
    velocityScore * 0.2 +
    responseScore * 0.15
  );

  stats.healthScore = score;

  if (stats.averageRating >= 4.5 && stats.totalReviews >= 20) {
    checks.push({
      category: 'REVIEWS',
      checkKey: 'review_rating_high',
      name: 'Google Review Health & Rating',
      status: 'PASSED',
      score,
      explanation: `Strong rating (${stats.averageRating} ★) across ${stats.totalReviews} total reviews with ${stats.responseRate}% owner response rate.`,
      recommendation: 'Maintain continuous review requests via automated SMS/WhatsApp funnels.'
    });
  } else if (stats.averageRating >= 4.0) {
    checks.push({
      category: 'REVIEWS',
      checkKey: 'review_rating_medium',
      name: 'Google Review Health & Rating',
      status: 'WARNING',
      score,
      explanation: `Moderate rating (${stats.averageRating} ★) with ${stats.totalReviews} reviews.`,
      recommendation: 'Increase 5-star review velocity to push rating above 4.5 ★.'
    });
  } else {
    checks.push({
      category: 'REVIEWS',
      checkKey: 'review_rating_low',
      name: 'Google Review Health & Rating',
      status: 'CRITICAL',
      score,
      explanation: `Review score is low (${stats.averageRating} ★). Google Map Pack heavily prioritizes listings > 4.5 ★.`,
      recommendation: 'Address customer dissatisfaction issues and proactively request reviews from happy clients.'
    });
  }

  return { checks, stats, score };
}
