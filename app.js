async function searchGoogle() {
  const query = document.getElementById('searchInput').value;
  const resultsDiv = document.getElementById('results');

  resultsDiv.innerHTML = '<p>Loading...</p>';

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);

    const results = await response.json();

    if (!results.length) {
      resultsDiv.innerHTML = '<p>No results found.</p>';
      return;
    }

    resultsDiv.innerHTML = results
      .map(
        result => `
          <div class="result">
            <a href="${result.link}" target="_blank">
              ${result.title}
            </a>
            <p>${result.snippet}</p>
          </div>
        `
      )
      .join('');
  } catch (err) {
    resultsDiv.innerHTML = '<p>Failed to fetch results.</p>';
  }
}