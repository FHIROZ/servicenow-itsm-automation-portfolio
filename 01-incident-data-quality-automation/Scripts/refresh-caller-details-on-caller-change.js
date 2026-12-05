  if (current.caller_id.changes()) {

        if (!current.caller_id.nil()) {

            var gr = new GlideRecord('sys_user');

            if (gr.get(current.getValue('caller_id'))) {

                current.setValue('short_description', gr.getValue('email'));

                current.setValue('description', gr.getDisplayValue('department'));
            }

        } else {

            current.setValue('short_description', '');
            current.setValue('description', '');
        }
    }

==========================================================================================================

if (current.caller_id.changes()) {

    if (gs.nil(current.caller_id)) {
        current.u_caller_email = '';
        current.u_caller_department = '';
    } else {
        var user = new GlideRecord('sys_user');

        if (user.get(current.caller_id)) {
            current.u_caller_email = user.getValue('email');
            current.u_caller_department = user.getValue('department');
        }
    }
}
