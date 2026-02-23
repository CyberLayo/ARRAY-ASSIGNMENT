const studentNames =['Joy', 'Mary', 'Elizabeth', 'Daniel', 'Jacob', 'Samuel', 'David', 'Sam', 'Treasure', 'Beloved', 'Moses', 'Elijah', 'Deborah', 'Ruth', 'Joan', 'Paul', 'Peter', 'John', 'Peace', 'Blessing']

// console.log(studentNames[studentNames.length -1]);

const showTable = document.getElementById('table')

for(i=0; i < studentNames.length; i++) {
  if (i % 2 == 0) {
    showTable.innerHTML += `<tr>
      <td class="text-success">${i+1}</td>
      <td class="text-success">${studentNames[i]}</td>
    </tr>`
  }else {
    showTable.innerHTML += `<tr>
      <td class="text-danger">${i+1}</td>
      <td class="text-danger">${studentNames[i]}</td>
    </tr>`
  }
}
