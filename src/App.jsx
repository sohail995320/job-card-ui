import React from 'react'
import Card from './components/Card'
const App = () => {
  const jobs = [
  {
    brandLogo: "data:image/jpeg;base64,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",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Mountain View, USA",
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.qI-czN7dQOdP3DpbxkzICQHaD4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    company: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Seattle, USA",
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.5MoH8qTW_swxJ-jDBlOd8QHaFj?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    company: "Meta",
    datePosted: "1 week ago",
    post: "Full Stack Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Menlo Park, USA",
  },
  {
    brandLogo: "https://tse4.mm.bing.net/th/id/OIP.6x6s1sTIRrU8my_FCLwPqwHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    company: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: "Cupertino, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.eR2Nzli9sN6rbRI3DXY3TgHaHk?w=193&h=197&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "Netflix",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Los Gatos, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.HRTNUh2b5-BfyQ4_CPY5uQHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "Microsoft",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Redmond, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.v4pPJZ2817gMi88klnsX3gHaEK?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Santa Clara, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.5njTXrlPKyy5BKKhQBDAsAHaEK?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "UI/UX Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "San Jose, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.WTdns2pNs-YGzwOVpfFBhQHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "Tesla",
    datePosted: "5 weeks ago",
    post: "Embedded Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Austin, USA",
  },
  {
    brandLogo: "https://www.bing.com/th/id/OIP.wywFrq1KEKhQDc_X5zfDawHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2",
    company: "OpenAI",
    datePosted: "10 weeks ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$100/hr",
    location: "San Francisco, USA",
  },
];
console.log(jobs);
//export default jobs
  return (
    <div className='parent'>
    {jobs.map(function(elem, idx){
      
     return <Card company={elem.company} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} datePosted={elem.datePosted} brandLogo={elem.brandLogo} />
    })}
    </div>
    
  )
}

export default App