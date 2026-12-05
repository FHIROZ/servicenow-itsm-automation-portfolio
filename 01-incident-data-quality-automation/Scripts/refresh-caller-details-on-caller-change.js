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
