
import { getGraduationRatesData } from './education/graduation-rates';
import { getEducationalAttainmentData } from './education/educational-attainment';
import { getSchoolFundingData } from './education/school-funding';
import { getCollegeDebtData } from './education/college-debt';
import { getAchievementGapData } from './education/achievement-gap';

export const getMockEducationData = () => {
  return {
    'graduation-rates': getGraduationRatesData(),
    'educational-attainment': getEducationalAttainmentData(),
    'school-funding': getSchoolFundingData(),
    'college-debt': getCollegeDebtData(),
    'achievement-gap': getAchievementGapData()
  };
};
