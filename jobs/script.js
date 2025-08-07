function searchJobs(titleSearch, locationSearch) {
  const title = titleSearch.toLowerCase();
  const location = locationSearch.toLowerCase();

  const result = [];

  for (let i = 0; i < jobs.length; i++) {
    const jobTitle = jobs[i].title.toLowerCase();
    const jobLocation = jobs[i].location.toLowerCase();

    if (jobTitle.includes(title) && jobLocation.includes(location)) {
      result.push(jobs[i]);
    }
  }

  return {
    result: result,
    count: result.length
  };
}

document.getElementById('searchBtn').addEventListener('click', function () {
  const locationInput = document.getElementById('locationInput').value;
  const titleInput = document.getElementById('titleInput').value;

  const searchResult = searchJobs(titleInput, locationInput);

  const resultsList = document.getElementById('resultsList');
  resultsList.innerHTML = '';

  if (searchResult.count === 0) {
    const li = document.createElement('li');
    li.textContent = '🔴 Nessun risultato trovato.';
    resultsList.appendChild(li);
  } else {
    for (let i = 0; i < searchResult.result.length; i++) {
      const job = searchResult.result[i];
      const li = document.createElement('li');
      li.textContent = `${job.title} – ${job.location}`;
      resultsList.appendChild(li);
    }
  }
});