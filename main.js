/*
el.innerHTML = '';
coursesData.slice(0,3).forEach(c=>{
const card = document.createElement('div');
card.className = 'course-card';
card.innerHTML = `<h3>${c.title}</h3><p>${c.desc}</p><a class="btn" href="course.html?id=${c.id}">Open Course</a>`;
el.appendChild(card);
});
}
*/


function renderCourses(){
const el = document.getElementById('courses');
if(!el) return;
el.innerHTML = '';
const progress = loadProgressAll();
coursesData.forEach(c=>{
const pct = progress[c.id] || 0;
const card = document.createElement('div');
card.className = 'course-card';
card.innerHTML = `
<h3>${c.title}</h3>
<p>${c.desc}</p>
<div style="margin-top:8px;display:flex;gap:8px;align-items:center;">
<a class="btn" href="course.html?id=${c.id}">Open</a>
<div style="margin-left:auto;color:var(--muted);font-size:13px">Progress: ${pct}%</div>
</div>
`;
el.appendChild(card);
});
}


function renderCoursePage(){
// get id from query param
const params = new URLSearchParams(location.search);
const id = params.get('id');