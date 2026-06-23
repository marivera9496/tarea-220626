const parties = {
  D: 'Democrat',
  R: 'Republican',
  ID: 'Independent'};

export function fetchJson(url) {
  return fetch(url).then(res => res.json());}

export function makeStatesMenu(states) {
  return `
    <option value="">Select a state</option>
    ${Object.entries(states).map(([abbr, name]) => `
      <option value="${abbr}">
        ${name}
      </option>
    `).join('')}
  `;}


export function makeMemberRows(data, selectedParties, selectedState) {
  return data
    .filter(member => selectedParties.includes(member.party))
    .filter(member => selectedState === "" || member.state === selectedState)
    .map(member => `
      <tr>
        <td>
          <a href="${member.url}" target="_blank">
            ${member.first_name} ${member.last_name}
          </a>
        </td>
        <td>${parties[member.party]}</td>
        <td>${member.state}</td>
        <td>${member.seniority}</td>
        <td>${member.votes_with_party_pct}</td>
      </tr>
    `)
    .join('');}
