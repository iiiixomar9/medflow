// Grade calculation utilities

export interface Assessment {
  id: string;
  title: string;
  category: string;
  obtained: number | null;
  maximum: number;
  weight: number | null;
}

export interface GradeSummary {
  earnedMarks: number;
  totalPossible: number;
  currentPercentage: number;
  remainingMarks: number;
  projectedFinal: number | null;
  targetFeasible: boolean | null;
}

export function calculateGrades(assessments: Assessment[], targetPercent?: number): GradeSummary {
  let earned = 0;
  let totalPossible = 0;
  let weightedEarned = 0;
  let totalWeight = 0;
  
  assessments.forEach(a => {
    if (a.obtained !== null && a.maximum > 0) {
      earned += a.obtained;
      totalPossible += a.maximum;
      if (a.weight !== null) {
        weightedEarned += (a.obtained / a.maximum) * a.weight;
        totalWeight += a.weight;
      }
    }
  });
  
  const currentPercentage = totalPossible > 0 ? (earned / totalPossible) * 100 : 0;
  
  let projectedFinal: number | null = null;
  if (totalWeight > 0 && totalWeight < 100) {
    const remainingWeight = 100 - totalWeight;
    projectedFinal = weightedEarned + (currentPercentage / 100) * remainingWeight;
  }
  
  let targetFeasible: boolean | null = null;
  if (targetPercent !== undefined && projectedFinal !== null) {
    targetFeasible = projectedFinal >= targetPercent;
  }
  
  return {
    earnedMarks: Number(earned.toFixed(1)),
    totalPossible: Number(totalPossible.toFixed(1)),
    currentPercentage: Number(currentPercentage.toFixed(1)),
    remainingMarks: Number((totalPossible - earned).toFixed(1)),
    projectedFinal: projectedFinal ? Number(projectedFinal.toFixed(1)) : null,
    targetFeasible,
  };
}
