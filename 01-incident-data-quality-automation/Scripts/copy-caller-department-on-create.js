if (current.caller_id) {
    var user = new GlideRecord('sys_user');

    if (user.get(current.caller_id)) {
        current.u_caller_department = user.getValue('department');
    }
}

// ============================================================

    if (current.operation() == 'insert' || current.caller_id.changes()) {

        if (!current.caller_id.nil()) {

            var sysID = current.getValue('caller_id');

            var gr = new GlideRecord('sys_user');

            gr.addQuery('sys_id', sysID);

            gr.query();

            if (gr.next()) {

                current.setValue('short_description',
                    gr.getDisplayValue('department') || 'No department assigned.');
            }

        } else {
            current.setValue('short_description', '');
        }
    }
