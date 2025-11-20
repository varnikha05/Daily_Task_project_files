
          $(document).ready(function () {
  try {
    const submissionData = JSON.parse(localStorage.getItem("submissionData")) || [];
 
    $.getJSON("formConfig.json", res => {
      try {
        const formConfig = res;
        $('#formTitle').text(formConfig.formTitle);
        renderForm({ fields: formConfig.fields });
 
        // Add Submit Button
        $('#dynamicForm').append(`
          <div class="text-center pt-4">
            <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">
              Submit
            </button>
          </div>
        `);
 
        // Render saved data
        renderTable({ data: submissionData, columns: formConfig.tableColumns });
        renderChart({ config: formConfig.chartConfig, data: submissionData });
 
        // Submit handler
        $('#dynamicForm').on('submit', function(e){
          e.preventDefault();
          try {
            const formData = collectFormData({ fields: formConfig.fields });
            submissionData.push(formData);
            localStorage.setItem("submissionData", JSON.stringify(submissionData));
            renderTable({ data: submissionData, columns: formConfig.tableColumns });
            renderChart({ config: formConfig.chartConfig, data: submissionData });
            this.reset();
            alert("Form submitted successfully!");
          } catch(err){
            console.error("Error in form submission:", err);
          }
        });
 
      } catch(err) {
        console.error("Error loading JSON config:", err);
      }
    });
  } catch(err){
    console.error("Error initializing script:", err);
  }
});
 
function renderForm({ fields }){
  try {
    const $form = $('#dynamicForm');
    fields.forEach(field => {
      const wrapper = $('<div class="mb-4"></div>');
      const isRequired = field.required ? 'required' : '';
      wrapper.append(`<label for="${field.id}" class="block text-sm font-medium text-gray-700 mb-1">
        ${field.title}${field.required ? '<span class="text-red-500">*</span>' : ''}</label>`);
 
      switch(field.type){
        case 'text':
        case 'email':
        case 'tel':
        case 'number':
          wrapper.append(`<input type="${field.type}" id="${field.id}" name="${field.id}"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" ${isRequired} />`);
          break;
 
        case 'dropdown':
          let dropdown = `<select id="${field.id}" name="${field.id}" ${isRequired}
            class="w-full border border-gray-300 rounded px-3 py-2">`;
          field.options.forEach(opt => dropdown += `<option value="${opt.value}">${opt.label}</option>`);
          dropdown += '</select>';
          wrapper.append(dropdown);
          break;
 
        case 'multiselect':
          let multi = `<select id="${field.id}" name="${field.id}" multiple ${isRequired}
            class="w-full border border-gray-300 rounded px-3 py-2" size="4">`;
          field.options.forEach(opt => multi += `<option value="${opt.value}">${opt.label}</option>`);
          multi += '</select>';
          multi += `<div id="${field.id}-selected" class="mt-2 text-blue-600 font-semibold"></div>`;
          wrapper.append(multi);
          break;
 
        case 'datepicker':
          wrapper.append(`<input type="text" id="${field.id}" name="${field.id}"
            class="datepicker w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>`);
          break;
 
        case 'file':
          wrapper.append(`<input type="file" id="${field.id}" name="${field.id}"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" ${isRequired}
            accept="${field.rules?.accept || ''}" />`);
          break;
 
        case 'textarea':
          wrapper.append(`<textarea id="${field.id}" name="${field.id}" rows="4"
            class="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>`);
          break;
      }
 
      $form.append(wrapper);
    });
 
    // Initialize plugins
    $(".datepicker").datepicker();
    $('#skills').multiselect();
    $('#locations').multiselect();
  } catch(err){
    console.error("Error rendering form:", err);
  }
}
 
function collectFormData({ fields }){
  try {
    const data = {};
    fields.forEach(field => {
      const el = document.getElementById(field.id);
      if(!el) return;
      if(field.type === 'multiselect'){
        const selected = Array.from(el.selectedOptions).map(opt => opt.value);
        data[field.id] = selected;
      } else if(field.type === 'file'){
        data[field.id] = el.files.length > 0 ? el.files[0].name : '';
      } else {
        data[field.id] = el.value;
      }
    });
    return data;
  } catch(err){
    console.error("Error collecting form data:", err);
    return {};
  }
}
 
function renderTable({ data, columns }){
  try {
    if(!data || data.length === 0) return;
    let table = `<table class="min-w-full bg-white border rounded shadow text-sm text-left">
      <thead><tr>`;
    columns.forEach(col => table += `<th class="px-4 py-2 border-b">${col.label}</th>`);
    table += `</tr></thead><tbody>`;
    data.forEach(entry => {
      table += '<tr>';
      columns.forEach(col => table += `<td class="px-4 py-2 border-b">${entry[col.key] || ''}</td>`);
      table += '</tr>';
    });
    table += '</tbody></table>';
    $('#submissionTable').html(table);
  } catch(err){
    console.error("Error rendering table:", err);
  }
}
 
function renderChart({ config, data }){
  try {
    const ctx = document.getElementById('experienceChart').getContext('2d');
    const counts = {};
    config.options.forEach(opt => counts[opt.value] = 0);
    data.forEach(entry => {
      if(entry[config.dataKey]) counts[entry[config.dataKey]] += 1;
    });
 
    const chartData = {
      labels: config.options.map(opt => opt.label),
      datasets: [{
        data: config.options.map(opt => counts[opt.value]),
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
      }]
    };
 
    if(window.myChart) window.myChart.destroy();
    window.myChart = new Chart(ctx, {
      type: config.type,
      data: chartData,
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' },
          title: { display: true, text: config.title }
        }
      }
    });
  } catch(err){
    console.error("Error rendering chart:", err);
  }
}