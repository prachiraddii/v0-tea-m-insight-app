export type RiskLevel = 'High' | 'Medium' | 'Low';

export const classifyRisk = (behavior: string): RiskLevel => {
  const lowerBehavior = behavior.toLowerCase();
  
  // High Risk: Aggressive behavior
  if (lowerBehavior.includes('aggressive') || 
      lowerBehavior.includes('attack') || 
      lowerBehavior.includes('bite') ||
      lowerBehavior.includes('dangerous')) {
    return 'High';
  }
  
  // Medium Risk: Injured animals
  if (lowerBehavior.includes('injured') || 
      lowerBehavior.includes('hurt') || 
      lowerBehavior.includes('bleeding') ||
      lowerBehavior.includes('limping')) {
    return 'Medium';
  }
  
  // Low Risk: All other cases
  return 'Low';
};

export const getRiskColor = (risk: RiskLevel): string => {
  switch (risk) {
    case 'High':
      return '#DC2626'; // Red
    case 'Medium':
      return '#F59E0B'; // Amber
    case 'Low':
      return '#10B981'; // Green
    default:
      return '#6B7280'; // Gray
  }
};
