const jobs = [...Array(18)].map((_,i)=>({
  id:i+1,
  title:["Frontend Developer","Backend Engineer","Full Stack Developer","DevOps Engineer","QA Engineer","Product Designer","UX Researcher","Graphic Designer","Marketing Manager","Data Analyst","Mobile Developer","SEO Specialist","Content Strategist","UI Designer","Cloud Engineer","HR Manager","Cybersecurity Analyst","Social Media Manager"][i],
  company:["Stripe","Notion","Airbnb","Amazon","Shopify","Figma","Meta","Canva","HubSpot","Google","Uber","Moz","Netflix","Adobe","Microsoft","Tesla","Cisco","TikTok"][i],
  location:["Remote","New York","Remote","Seattle","Remote","San Francisco","Remote","Remote","Boston","New York","San Francisco","Remote","Los Angeles","Seattle","Boston","Austin","Remote","New York"][i],
  category:["IT","IT","IT","IT","IT","Design","Design","Design","Marketing","IT","IT","Marketing","Marketing","Design","IT","HR","IT","Marketing"][i],
  experience:["Mid-Level","Senior","Senior","Mid-Level","Fresher","Mid-Level","Senior","Fresher","Senior","Mid-Level","Senior","Mid-Level","Senior","Mid-Level","Senior","Senior","Mid-Level","Fresher"][i],
  salary:"$80k - $180k",
  description:"Exciting opportunity to work with a growing tech team."
}));

let currentPage = 1;
const jobsPerPage = 8;

function getFilteredJobs(){
  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  const locationValue = document.getElementById("locationFilter").value;
  const categoryValue = document.getElementById("categoryFilter").value;
  const experienceValue = document.getElementById("experienceFilter").value;

  return jobs.filter(job =>
    job.title.toLowerCase().includes(searchValue) &&
    (locationValue === "" || job.location === locationValue) &&
    (categoryValue === "" || job.category === categoryValue) &&
    (experienceValue === "" || job.experience === experienceValue)
  );
}

function render(){
  const filteredJobs = getFilteredJobs();
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  if(currentPage > totalPages) currentPage = totalPages || 1;

  const start = (currentPage-1)*jobsPerPage;
  const paginatedJobs = filteredJobs.slice(start,start+jobsPerPage);

  document.getElementById("resultCount").textContent = filteredJobs.length;

  document.getElementById("jobList").innerHTML = paginatedJobs.map(job=>`
  <div class="job-card">
    <div>
      <h4 class="font-semibold text-sm mb-1">${job.title}</h4>
      <p class="text-gray-500 text-xs">${job.company}</p>
      <p class="text-gray-400 text-xs">${job.location}</p>
      <p class="text-xs text-green-600 font-semibold">${job.experience}</p>
      <p class="text-xs text-blue-500 font-semibold">${job.category}</p>
      <p class="text-xs text-gray-600 mt-2">${job.description}</p>
    </div>
    <div class="mt-4 space-y-2">
      <p class="text-orange-500 font-bold text-sm">${job.salary}</p>
      <button onclick="openModal(${job.id})"
      class="w-full bg-black text-white py-1.5 rounded-full text-xs">
      View More
      </button>
    </div>
  </div>
  `).join("");

  let paginationHTML="";

  paginationHTML+=`
  <button onclick="changePage(${currentPage-1})"
  ${currentPage===1?"disabled":""}
  class="px-3 py-1 border rounded ${currentPage===1?"disabled-btn":""}">
  Previous</button>`;

  for(let i=1;i<=totalPages;i++){
    paginationHTML+=`
    <button onclick="changePage(${i})"
    class="px-3 py-1 border rounded ${currentPage===i?'bg-black text-white':''}">
    ${i}</button>`;
  }

  paginationHTML+=`
  <button onclick="changePage(${currentPage+1})"
  ${currentPage===totalPages?"disabled":""}
  class="px-3 py-1 border rounded ${currentPage===totalPages?"disabled-btn":""}">
  Next</button>`;

  document.getElementById("pagination").innerHTML=paginationHTML;
}

function changePage(page){
  const totalPages=Math.ceil(getFilteredJobs().length/jobsPerPage);
  if(page<1||page>totalPages) return;
  currentPage=page;
  render();
}

function resetFilters(){
  document.getElementById("searchInput").value="";
  document.getElementById("locationFilter").value="";
  document.getElementById("categoryFilter").value="";
  document.getElementById("experienceFilter").value="";
  currentPage=1;
  render();
}

document.querySelectorAll("input, select").forEach(el=>{
  el.addEventListener("input",()=>{currentPage=1;render();});
});

function openModal(id){
  const job=jobs.find(j=>j.id===id);
  modalTitle.textContent=job.title;
  modalCompany.textContent=job.company;
  modalLocation.textContent=job.location;
  modalExperience.textContent=job.experience;
  modalSalary.textContent=job.salary;
  modalDescription.textContent=job.description;
  jobModal.classList.remove("hidden");
  jobModal.classList.add("flex");
}

function closeModal(){
  jobModal.classList.add("hidden");
  jobModal.classList.remove("flex");
  jobDetails.classList.remove("hidden");
  applyForm.classList.add("hidden");
}

function showApplyForm(){
  jobDetails.classList.add("hidden");
  applyForm.classList.remove("hidden");
}

function submitApplication(){
  alert("Application submitted successfully!");
  closeModal();
}

render();