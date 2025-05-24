
import React from 'react';
import ForumGuidelinesHero from '@/components/forum-guidelines/ForumGuidelinesHero';
import GuidelinesContent from '@/components/forum-guidelines/GuidelinesContent';
import CommunityStandards from '@/components/forum-guidelines/CommunityStandards';
import ViolationReportForm from '@/components/forum-guidelines/ViolationReportForm';
import GuidelinesStats from '@/components/forum-guidelines/GuidelinesStats';
import GuidelinesCharts from '@/components/forum-guidelines/GuidelinesCharts';
import ModerationTable from '@/components/forum-guidelines/ModerationTable';
import GuidelinesQuiz from '@/components/forum-guidelines/GuidelinesQuiz';
import AppealProcess from '@/components/forum-guidelines/AppealProcess';

const ForumGuidelines = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ForumGuidelinesHero />
      
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <GuidelinesContent />
          
          <CommunityStandards />
          
          <GuidelinesStats />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <GuidelinesCharts />
            <ViolationReportForm />
          </div>
          
          <ModerationTable />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <GuidelinesQuiz />
            <AppealProcess />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumGuidelines;
