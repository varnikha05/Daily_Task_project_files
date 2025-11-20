$(document).ready(function () {
    const form = $('#dynamicForm');
    const tableContainer = $('#submissionTable');
    let submissions = [];
    let formConfig = null;
    $.getJSON("formConfig.json", res => {
        try {
            const formConfig = res;
            $('#formTitle').text(Job_form.formTitle);
            renderForm({ fields: Job_form.fields });

            // Add Submit Button
            $('#dynamicForm').append(`
          <div class="text-center pt-4">
            <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow">
              Submit
            </button>
          </div>
        `);

            // Render saved data
            renderTable({ data: submissions, columns: Job_form.tableColumns });
            // renderChart({ config: formConfig.chartConfig, data: submissionData });

            // Submit handler
            $('#dynamicForm').on('submit', function (e) {
                e.preventDefault();
                try {
                    const formData = collectFormData({ fields: formConfig.fields });
                    submissions.push(formData);
                    localStorage.setItem("submissionData", JSON.stringify(submissions));
                    renderTable({ data: submissionData, columns: Job_form.tableColumns });


                    this.reset();
                    alert("Form submitted successfully!");
                } catch (err) {
                    console.error("Error in form submission:", err);
                }
            });

        } catch (err) {
            console.error("Error loading JSON config:", err);
        }
    });

    function showError(id, message) {
        $(`#${id}`).addClass('border-red-500');
        $(`#error-${id}`).text(message).show();
    }

    function clearError(id) {
        $(`#${id}`).removeClass('border-red-500');
        $(`#error-${id}`).hide();
    }

    function createField(field) {
        try {
            let fieldHTML = `<div class="mb-4">
                <label for="${field.id}" class="block font-medium">${field.title}${field.required ? ' *' : ''}</label>`;
            let errorSpan = `<span id="error-${field.id}" class="text-red-500 text-sm hidden"></span>`;

            switch (field.type) {
                case 'text':
                case 'email':
                case 'tel':
                case 'number':
                    fieldHTML += `<input type="${field.type}" id="${field.id}" class="w-full p-2 border rounded" ${field.required ? 'required' : ''}>`;
                    break;
                case 'radio':
                    field.options.forEach(opt => {
                        fieldHTML += `<label class="mr-4">
                            <input type="radio" name="${field.id}" value="${opt.value}" class="mr-1">${opt.label}
                        </label>`;
                    });
                    break;
                case 'file':
                    fieldHTML += `<input type="file" id="${field.id}" class="w-full p-2 border rounded" ${field.rules?.accept ? `accept="${field.rules.accept}"` : ''}>`;
                    break;
                case 'multiselect':
                    fieldHTML += `<select id="${field.id}" multiple class="w-full">`;
                    field.options.forEach(opt => {
                        fieldHTML += `<option value="${opt.value}">${opt.label}</option>`;
                    });
                    fieldHTML += `</select>`;
                    break;
                case 'tokenize2':
                    fieldHTML += `<select id="${field.id}" mutliple class="w-full p-2 border rounded">`;
                    field.options.forEach(opt => {
                        fieldHTML += `<option value="${opt.value}">${opt.label}</option>`;
                    });
                    fieldHTML += `</select>`;
                    break;

                case 'dropdown':
                    fieldHTML += `<select id="${field.id}" class="w-full p-2 border rounded">`;
                    field.options.forEach(opt => {
                        fieldHTML += `<option value="${opt.value}">${opt.label}</option>`;
                    });
                    fieldHTML += `</select>`;
                    break;
                case 'datepicker':
                    fieldHTML += `<input type="text" id="${field.id}" class="w-full p-2 border rounded">`;
                    break;
                case 'textarea':
                    fieldHTML += `<textarea id="${field.id}" class="w-full p-2 border rounded" rows="4"></textarea>`;
                    break;
            }

            fieldHTML += errorSpan + `</div>`;
            form.append(fieldHTML);

            // Plugin Initializations
            if (field.type === 'multiselect') {
                $(`#${field.id}`).multiselect();
            }
            if (field.type === 'datepicker') {
                $(`#${field.id}`).datepicker({ dateFormat: 'yy-mm-dd' });
            }
            if (field.type === 'tokenize2') {
                $(`#${field.id}`).tokenize2();
            }

            // Real-time validation (key, change, blur)
            $(`#${field.id}`).on('input change blur', function () {
                validateField(field);
            });

        } catch (error) {
            console.error(`Error creating field ${field.id}:`, error);
        }
    }

    function validateField(field) {
        try {
            let value;
            if (field.type === 'radio') {
                value = $(`input[name="${field.id}"]:checked`).val();
            } else {
                value = $(`#${field.id}`).val();
            }

            const rules = field.rules || {};
            let isValid = true;

            if (field.required && (value == null || value.trim() === '')) {
                showError(field.id, `${field.title} is required`);
                isValid = false;
            } else if (rules.pattern && !new RegExp(rules.pattern).test(value)) {
                showError(field.id, rules.title || 'Invalid format');
                isValid = false;
            } else if (rules.maxLength && value.length > rules.maxLength) {
                showError(field.id, `Maximum ${rules.maxLength} characters allowed`);
                isValid = false;
            } else if (rules.min && value < rules.min) {
                showError(field.id, `Minimum value is ${rules.min}`);
                isValid = false;
            } else if (rules.max && value > rules.max) {
                showError(field.id, `Maximum value is ${rules.max}`);
                isValid = false;
            } else {
                clearError(field.id);
            }

            return isValid;
        } catch (error) {
            console.error(`Validation error for ${field.id}:`, error);
            return false;
        }
    }
    //

    function collectData() {
        try {
            const data = {};
            let isFormValid = true;

            formConfig.fields.forEach(field => {
                let value;
                if (field.type === 'radio') {
                    value = $(`input[name="${field.id}"]:checked`).val() || '';
                } else if (field.type === 'multiselect') {
                    value = $(`#${field.id}`).val();
                } else {
                    value = $(`#${field.id}`).val();
                }

                if (!validateField(field)) {
                    isFormValid = false;
                }
                data[field.id] = value;
            });

            return isFormValid ? data : null;
        } catch (error) {
            console.error('Error collecting form data:', error);
            return null;
        }
    }

    function renderTable() {
        try {
            const columns = formConfig.tableColumns.map(col => ({
                title: col.label,
                data: col.key
            }));

            tableContainer.html('<table id="dataTable" class="display w-full"></table>');

            $('#dataTable').DataTable({
                data: submissions,
                columns: columns,
                destroy: true
            });
        } catch (error) {
            console.error('Error rendering table:', error);
        }
    }

    // Fetch JSON and Initialize form
    $.getJSON('Job_form.json', function (data) {
        formConfig = data;

        formConfig.fields.forEach(createField);

        $('#submitBtn').on('click', function () {
            const formData = collectData();
            if (formData) {
                submissions.push(formData);
                localStorage.setItem('formSubmissions', JSON.stringify(submissions));
                renderTable();
                form[0].reset();
                $('.text-red-500').hide();
            }
        });
    }).fail(function () {
        console.error('Failed to load form configuration JSON.');
    });


});
