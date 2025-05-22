
// Common utility functions for statistics data

/**
 * Generates a unique ID for statistics items
 */
export const generateStatId = (prefix: string = 'stat'): string => {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * Gets the current date formatted for data source citations
 */
export const getCurrentDate = (): string => {
  return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};
