import React from 'react'

const courses = [
  { 
    subject: 'Physics - Mechanics', 
    instructor: 'Dr. Rajesh Kumar', 
    grade: 'Class 12', 
    time: '10:00 AM', 
    students: '45 students' 
  },
  { 
    subject: 'Mathematics - Algebra', 
    instructor: 'Prof. Meera Singh', 
    grade: 'Class 10', 
    time: '2:00 PM', 
    students: '38 students' 
  },
  { 
    subject: 'Chemistry - Organic', 
    instructor: 'Dr. Amit Sharma', 
    grade: 'Class 11', 
    time: '4:00 PM', 
    students: '52 students' 
  },
]

const ContentUpload = () => {
  return (
    <div className="bg-white rounded-[14px] shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-[#eef0f3] p-6 h-full">
      <h3 className="text-lg font-bold text-[#1e293b] mb-4">Course content Updated</h3>
      <div className="space-y-3">
        {courses.map((course, index) => (
          <div key={index} className="px-4 py-3 bg-[#f8fafc] rounded-xl flex items-center justify-between border border-[#f1f5f9]">
            <div className="flex flex-col gap-0.5">
              <h4 className="text-[14px] font-semibold text-[#1e293b]">{course.subject}</h4>
              <p className="text-[13px] text-[#64748b]">
                {course.instructor} • {course.grade}
              </p>
            </div>
            <div className="text-right flex flex-col gap-0.5">
              <p className="text-[14px] font-semibold text-[#0284c7]">{course.time}</p>
              <p className="text-[13px] text-[#64748b]">{course.students}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ContentUpload
