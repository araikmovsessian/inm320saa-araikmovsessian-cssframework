/* =====================================================================
   INM320 — Dashboard Kit "Overview"
   Handles the "Create new task" modal form: on submit, a new task is added
   to the Tasks list, the form is reset and the Bootstrap modal is closed.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('new-task-form');
    var list = document.getElementById('task-list');
    var modalEl = document.getElementById('newTaskModal');

    if (!form || !list || !modalEl) {
        return;
    }

    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);

    // Maps the priority <select> value to its badge class and label.
    var badgeClass = { urgent: 'badge-urgent', new: 'badge-new', default: 'badge-default' };
    var badgeLabel = { urgent: 'Urgent', new: 'New', default: 'Default' };

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var name = document.getElementById('task-name').value.trim();
        var priority = document.getElementById('task-priority').value;

        if (!name) {
            return;
        }

        // Build the new task row with the same Bootstrap markup as the others.
        var item = document.createElement('li');
        item.className = 'list-group-item d-flex align-items-center gap-3 px-4 py-3';

        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'form-check-input rounded-circle task-check flex-shrink-0 m-0';

        var label = document.createElement('span');
        label.className = 'fw-semibold flex-grow-1';
        label.textContent = name;

        var badge = document.createElement('span');
        badge.className = 'badge ' + badgeClass[priority] + ' rounded text-uppercase';
        badge.textContent = badgeLabel[priority];

        item.append(checkbox, label, badge);
        list.append(item);

        form.reset();
        modal.hide();
    });
});
