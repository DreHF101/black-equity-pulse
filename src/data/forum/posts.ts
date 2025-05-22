
import { ForumPost } from "@/types/forum";

export const forumPosts: Record<number, ForumPost[]> = {
  9: [
    {
      id: 1,
      topicId: 9,
      content: `<p>As we've been discussing the police reform issue, I wanted to share some key statistics that highlight why reform is so necessary:</p>
      
      <ul>
        <li>Black Americans are 3.23 times more likely than white Americans to be killed by police</li>
        <li>Despite making up just 13% of the US population, Black Americans account for 28% of those killed by police since 2013</li>
        <li>Black Americans are more likely to be unarmed when killed by police compared to white Americans</li>
        <li>Studies show that implementing comprehensive policy reforms can reduce police violence by up to 72%</li>
      </ul>
      
      <p>I believe we need to focus on the following key areas for reform:</p>
      
      <ol>
        <li><strong>Enhanced accountability measures</strong>: Independent oversight boards with civilian participation</li>
        <li><strong>Comprehensive data collection</strong>: Mandatory reporting on stops, searches, use of force</li>
        <li><strong>Training reform</strong>: De-escalation training and implicit bias education</li>
        <li><strong>Policy changes</strong>: Banning chokeholds and requiring body cameras</li>
        <li><strong>Community engagement</strong>: Creating mechanisms for community input in policing priorities</li>
      </ol>
      
      <p>Would be interested to hear what specific reforms others feel would be most impactful in their communities.</p>`,
      createdAt: "2025-05-07T11:30:00Z",
      author: {
        id: 9,
        name: "CommunityOrganizer",
        avatar: "/placeholder.svg",
        role: "Community Organizer",
        postCount: 187,
        joinDate: "2024-02-15"
      },
      likes: 43
    },
    {
      id: 2,
      topicId: 9,
      content: `<p>Thank you for starting this important discussion. From my experience working in policy advocacy, I'd add that we need to consider the economic aspects of police reform as well:</p>
      
      <ul>
        <li>Many cities spend 20-40% of their general fund budgets on policing</li>
        <li>Reallocating even a portion of these funds to preventative services and community programs could address root causes of crime</li>
        <li>Communities with stronger social services and economic opportunities tend to have lower crime rates</li>
      </ul>
      
      <p>One approach that's been effective in some communities is participatory budgeting, where community members have direct input on how a portion of public safety funds are allocated. This can lead to more targeted investments that address specific community needs.</p>
      
      <p>I also want to highlight the importance of data transparency. We can't improve what we don't measure, and many departments still don't make their data readily accessible to researchers and the public.</p>`,
      createdAt: "2025-05-07T13:45:00Z",
      author: {
        id: 15,
        name: "PolicyAdvocate",
        avatar: "/placeholder.svg",
        role: "Policy Researcher",
        postCount: 154,
        joinDate: "2024-03-22"
      },
      likes: 37
    },
    {
      id: 3,
      topicId: 9,
      content: `<p>As someone who's been involved in community organizing for police accountability for the past five years, I've found that sustained community pressure is absolutely essential. Reform efforts often lose momentum after initial media attention fades.</p>
      
      <p>Here are some effective strategies I've seen work:</p>
      
      <ul>
        <li><strong>Coalition building</strong> - Partner with diverse organizations including faith groups, businesses, and educational institutions</li>
        <li><strong>Regular community forums</strong> - Create ongoing dialogue between residents and police leadership</li>
        <li><strong>Clear, actionable demands</strong> - Focus on specific policy changes rather than general calls for reform</li>
        <li><strong>Data-driven approach</strong> - Use statistics to demonstrate disparities and track progress</li>
        <li><strong>Engagement with elected officials</strong> - Regular meetings and accountability sessions with policymakers</li>
      </ul>
      
      <p>It's also important to recognize that many officers want to serve their communities well but may be working within systems that need structural change. Including perspectives from reform-minded officers can sometimes help build broader support.</p>
      
      <p>Has anyone had success with specific organizing strategies in their communities?</p>`,
      createdAt: "2025-05-07T16:20:00Z",
      author: {
        id: 22,
        name: "GrassrootsLeader",
        avatar: "/placeholder.svg",
        role: "Community Member",
        postCount: 89,
        joinDate: "2024-07-10"
      },
      likes: 29
    }
  ],
  11: [
    {
      id: 1,
      topicId: 11,
      content: `<p>I've been analyzing the latest data on the racial wealth gap, and I wanted to share some key findings that can help inform our discussions and advocacy work:</p>
      
      <h4>Key Statistics on the Racial Wealth Gap</h4>
      
      <ul>
        <li>The median white family has approximately <strong>8 times the wealth</strong> of the median Black family</li>
        <li>While white families have a median net worth of approximately $188,200, Black families have a median net worth of only $24,100</li>
        <li>Even when controlling for education, income, and occupation, significant wealth disparities persist</li>
        <li>About 19% of Black households have zero or negative net worth, compared to about 9% of white households</li>
      </ul>
      
      <h4>Historical and Systemic Factors</h4>
      
      <p>These disparities didn't arise by accident. They are the result of historical policies and practices including:</p>
      
      <ul>
        <li>Redlining and housing discrimination</li>
        <li>Employment discrimination</li>
        <li>Unequal access to education</li>
        <li>Disparities in inheritance and intergenerational wealth transfer</li>
        <li>Predatory lending practices that have disproportionately affected Black communities</li>
      </ul>
      
      <p>Understanding these root causes is essential for developing effective strategies to address the wealth gap. I've attached a detailed chart showing the wealth gap trends over the past 50 years.</p>
      
      <p>I believe our community financial education efforts need to explicitly address these systemic issues while providing practical strategies for building wealth despite these barriers. What are your thoughts?</p>`,
      createdAt: "2025-05-06T09:45:00Z",
      author: {
        id: 11,
        name: "DataAnalyst",
        avatar: "/placeholder.svg",
        role: "Economic Researcher",
        postCount: 156,
        joinDate: "2024-01-20"
      },
      likes: 52
    },
    {
      id: 2,
      topicId: 11,
      content: `<p>Thank you for sharing this important data. As someone who researches economic policy, I want to add some context about policy solutions that could help address these disparities:</p>
      
      <h4>Potential Policy Interventions</h4>
      
      <ul>
        <li><strong>Baby bonds or children's savings accounts</strong> - Government-seeded savings accounts for every child that grow until adulthood, with larger contributions for lower-income families</li>
        <li><strong>Reparative housing policies</strong> - Targeted homeownership assistance in historically redlined areas</li>
        <li><strong>Student loan forgiveness</strong> - Black students carry significantly higher student debt burdens</li>
        <li><strong>Strengthened small business support</strong> - Enhanced capital access for Black entrepreneurs</li>
        <li><strong>Reform of tax policies</strong> that currently favor wealth over income</li>
      </ul>
      
      <p>Research indicates that the wealth gap is too large to be closed through individual actions alone. Systemic policy changes are needed alongside community-based financial empowerment initiatives.</p>
      
      <p>Has anyone been involved in advocacy for any of these policy solutions? I'd be interested in hearing about local initiatives that are showing promise.</p>`,
      createdAt: "2025-05-06T11:20:00Z",
      author: {
        id: 18,
        name: "EconomicResearcher",
        avatar: "/placeholder.svg",
        role: "Policy Analyst",
        postCount: 123,
        joinDate: "2024-04-08"
      },
      likes: 48
    }
  ]
};
